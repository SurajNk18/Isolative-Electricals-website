package com.isolative.backend;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.icegreen.greenmail.configuration.GreenMailConfiguration;
import com.icegreen.greenmail.junit5.GreenMailExtension;
import com.icegreen.greenmail.util.ServerSetupTest;
import com.isolative.backend.notification.EmailNotificationLog;
import com.isolative.backend.notification.EmailNotificationLogRepository;
import com.isolative.backend.notification.NotificationStatus;
import com.isolative.backend.repository.CareerApplicationRepository;
import com.isolative.backend.repository.EnquiryLockRepository;
import com.isolative.backend.repository.ServiceEnquiryRepository;
import jakarta.mail.BodyPart;
import jakarta.mail.Multipart;
import jakarta.mail.internet.MimeMessage;
import jakarta.servlet.http.Cookie;
import java.io.InputStream;
import java.util.Map;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.RegisterExtension;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest(properties = "WORKFLOW_ALERT_EMAIL=operations@example.org")
@AutoConfigureMockMvc
@ActiveProfiles("test")
class IsolativeBackendIntegrationTest {

    @RegisterExtension
    static GreenMailExtension greenMail = new GreenMailExtension(ServerSetupTest.SMTP.port(3025))
        .withConfiguration(GreenMailConfiguration.aConfig().withDisabledAuthentication())
        .withPerMethodLifecycle(false);

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private ServiceEnquiryRepository enquiryRepository;

    @Autowired
    private EnquiryLockRepository enquiryLockRepository;

    @Autowired
    private EmailNotificationLogRepository notificationLogRepository;

    @Autowired
    private CareerApplicationRepository careerApplicationRepository;

    @Autowired
    private org.springframework.jdbc.core.JdbcTemplate jdbc;

    @Autowired
    private com.isolative.backend.notification.VisitorReceipts receipts;

    @BeforeEach
    void resetState() throws Exception {
        greenMail.purgeEmailFromAllMailboxes();
        jdbc.update("DELETE FROM visitor_receipt");
        jdbc.update("DELETE FROM service_activity");
        notificationLogRepository.deleteAll();
        enquiryLockRepository.deleteAll();
        enquiryRepository.deleteAll();
        careerApplicationRepository.deleteAll();
    }

    @Test
    void endToEndEnquiryPersistenceSingleEmailPdfAndDuplicateLock() throws Exception {
        Map<String, Object> payload = Map.of(
            "customerName", "Rohan Deshmukh",
            "companyName", "Maharashtra Grid Utility",
            "email", "rohan.deshmukh@example.com",
            "phone", "+91 98765 43210",
            "serviceRequired", "Transformer Testing",
            "message", "Need Tan Delta and SFRA diagnostics for 100 MVA 220 kV power transformer."
        );

        MvcResult createResult = mockMvc.perform(
            post("/api/v1/enquiries")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(payload))
        )
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.enquiryId").value(org.hamcrest.Matchers.matchesPattern("^IEPL-\\d{8}-[A-Z0-9]{6}$")))
            .andExpect(jsonPath("$.emailNotification.delivered").value(true))
            .andExpect(jsonPath("$.emailNotification.duplicate").value(false))
            .andReturn();

        JsonNode createdJson = objectMapper.readTree(createResult.getResponse().getContentAsString());
        String enquiryId = createdJson.get("enquiryId").asText();

        assertThat(enquiryRepository.findByEnquiryId(enquiryId)).isPresent();
        assertThat(enquiryLockRepository.count()).isEqualTo(1);

        EmailNotificationLog logEntry = notificationLogRepository.findByEnquiryId(enquiryId).orElseThrow();
        assertThat(logEntry.getStatus()).isEqualTo(NotificationStatus.SENT);
        assertThat(logEntry.getRecipient()).isEqualTo("hr.isolative@gmail.com");

        // Verify strictly ONE email with PDF attachment
        MimeMessage[] received = greenMail.getReceivedMessages();
        assertThat(received).hasSize(1);
        MimeMessage mail = received[0];
        assertThat(mail.getSubject()).isEqualTo("New Service Enquiry – Isolative Electricals Pvt. Ltd.");
        assertThat(mail.getReplyTo()[0].toString()).contains("rohan.deshmukh@example.com");

        boolean foundPdf = false;
        Multipart multipart = (Multipart) mail.getContent();
        for (int i = 0; i < multipart.getCount(); i++) {
            BodyPart part = multipart.getBodyPart(i);
            if (part.getFileName() != null && part.getFileName().equals("Isolative-Enquiry-" + enquiryId + ".pdf")) {
                try (InputStream is = part.getInputStream()) {
                    byte[] bytes = is.readAllBytes();
                    assertThat(new String(bytes, 0, 4)).isEqualTo("%PDF");
                    foundPdf = true;
                }
            }
        }
        assertThat(foundPdf).isTrue();

        // Duplicate submission within 10-min window must return 409 and send NO extra email
        mockMvc.perform(
            post("/api/v1/enquiries")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(payload))
        )
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.code").value("duplicate-enquiry"))
            .andExpect(jsonPath("$.existingEnquiryId").value(enquiryId));

        assertThat(greenMail.getReceivedMessages()).hasSize(1);
        receipts.deliverPending();
        receipts.deliverPending();
        assertThat(greenMail.getReceivedMessages()).hasSize(2);
        var confirmation = greenMail.getReceivedMessages()[1];
        assertThat(confirmation.getAllRecipients()[0].toString()).isEqualTo("rohan.deshmukh@example.com");
        assertThat(confirmation.getContent().toString()).contains("Transformer Testing",enquiryId);

    }

    @Test
    void dirtyDozenSecurityInvariantsMustBeRejected() throws Exception {
        // 1. Unauthenticated admin read/update/delete denied
        mockMvc.perform(get("/api/v1/admin/enquiries")).andExpect(status().isUnauthorized());
        mockMvc.perform(
            patch("/api/v1/admin/enquiries/IEPL-20261217-AAAAAA/status")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"status\":\"quoted\"}")
        ).andExpect(status().isUnauthorized());
        mockMvc.perform(delete("/api/v1/admin/enquiries/IEPL-20261217-AAAAAA")).andExpect(status().isUnauthorized());

        // 2. Ghost field / shadow write rejected (hasOnly parity)
        mockMvc.perform(
            post("/api/v1/enquiries")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "customerName": "Test User",
                      "companyName": "Test Co",
                      "email": "test@example.com",
                      "phone": "+91 9876543210",
                      "serviceRequired": "Transformer Testing",
                      "message": "Testing extra field rejection.",
                      "isAdminApproved": true
                    }
                    """)
        ).andExpect(status().isBadRequest());

        // 3. Pre-completed status injection rejected
        mockMvc.perform(
            post("/api/v1/enquiries")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "customerName": "Test User",
                      "companyName": "Test Co",
                      "email": "test@example.com",
                      "phone": "+91 9876543210",
                      "serviceRequired": "Transformer Testing",
                      "message": "Testing status injection rejection.",
                      "status": "quoted"
                    }
                    """)
        ).andExpect(status().isBadRequest());

        // 4. Timestamp forgery rejected
        mockMvc.perform(
            post("/api/v1/enquiries")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "customerName": "Test User",
                      "companyName": "Test Co",
                      "email": "test@example.com",
                      "phone": "+91 9876543210",
                      "serviceRequired": "Transformer Testing",
                      "message": "Testing timestamp forgery rejection.",
                      "submittedAt": "2020-01-01T00:00:00Z"
                    }
                    """)
        ).andExpect(status().isBadRequest());

        // 5. Oversized payload (> 3000 chars) rejected
        String hugeMsg = "A".repeat(3005);
        mockMvc.perform(
            post("/api/v1/enquiries")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of(
                    "customerName", "Test User",
                    "companyName", "Test Co",
                    "email", "oversized@example.com",
                    "phone", "+91 9876543210",
                    "serviceRequired", "Transformer Testing",
                    "message", hugeMsg
                )))
        ).andExpect(status().isBadRequest());

        // 6. Honeypot trap rejected
        mockMvc.perform(
            post("/api/v1/enquiries")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of(
                    "customerName", "Test User",
                    "companyName", "Test Co",
                    "email", "bot@example.com",
                    "phone", "+91 9876543210",
                    "serviceRequired", "Transformer Testing",
                    "message", "Bot submission test.",
                    "hp", "filled-by-bot"
                )))
        ).andExpect(status().isBadRequest());
    }

    @Test
    void adminAuthSearchStatusUpdatePdfDeleteAndRoleIsolation() throws Exception {
        // Create an enquiry first
        MvcResult createRes = mockMvc.perform(
            post("/api/v1/enquiries")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of(
                    "customerName", "Ananya Kulkarni",
                    "companyName", "Solar Park Infra",
                    "email", "ananya@solarpark.example",
                    "phone", "+91 99887 76655",
                    "serviceRequired", "Relay Testing",
                    "message", "Need CMC 310 three-phase protection relay testing at 132 kV bay."
                )))
        ).andExpect(status().isCreated()).andReturn();
        String enquiryId = objectMapper.readTree(createRes.getResponse().getContentAsString())
            .get("enquiryId").asText();

        // Wrong password rejected
        mockMvc.perform(
            post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"email":"rajeshwarigauri733@gmail.com","password":"WrongPassword123"}
                    """)
        ).andExpect(status().isUnauthorized());

        // Primary admin login
        MvcResult loginResult = mockMvc.perform(
            post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"email":"rajeshwarigauri733@gmail.com","password":"TestAdminPassword#2026"}
                    """)
        )
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.primaryAdmin").value(true))
            .andReturn();

        Cookie adminCookie = loginResult.getResponse().getCookie("iepl_admin_token");
        assertThat(adminCookie).isNotNull();

        String followUp = "/api/v1/admin/enquiries/" + enquiryId + "/follow-up";
        String plan = """
            {"followUpOn":"2030-01-15","internalNote":" Call site manager ","followUpRevision":0}
            """;
        mockMvc.perform(patch(followUp).contentType(MediaType.APPLICATION_JSON).content(plan))
            .andExpect(status().isUnauthorized());
        mockMvc.perform(patch(followUp).cookie(adminCookie).contentType(MediaType.APPLICATION_JSON)
            .content(plan.replace("Call site manager", "a".repeat(1001))))
            .andExpect(status().isBadRequest());
        mockMvc.perform(patch(followUp).cookie(adminCookie).contentType(MediaType.APPLICATION_JSON).content(plan))
            .andExpect(status().isOk()).andExpect(jsonPath("$.followUpRevision").value(1));
        mockMvc.perform(patch(followUp).cookie(adminCookie).contentType(MediaType.APPLICATION_JSON).content(plan))
            .andExpect(status().isConflict());

        // Search & filter
        mockMvc.perform(
            get("/api/v1/admin/enquiries")
                .cookie(adminCookie)
                .param("q", "Solar Park")
                .param("status", "new")
        )
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(1))
            .andExpect(jsonPath("$[0].internalNote").value("Call site manager"))
            .andExpect(jsonPath("$[0].followUpOn").value("2030-01-15"))
            .andExpect(jsonPath("$[0].enquiryId").value(enquiryId));

        // Attempt to tamper with customer PII alongside status -> rejected (400)
        mockMvc.perform(
            patch("/api/v1/admin/enquiries/" + enquiryId + "/status")
                .cookie(adminCookie)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"status\":\"quoted\",\"phone\":\"1111111111\"}")
        ).andExpect(status().isBadRequest());

        // Valid status update
        mockMvc.perform(
            patch("/api/v1/admin/enquiries/" + enquiryId + "/status")
                .cookie(adminCookie)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"status\":\"in-review\"}")
        )
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("in-review"));

        mockMvc.perform(patch("/api/v1/admin/enquiries/" + enquiryId + "/status")
            .cookie(adminCookie).contentType(MediaType.APPLICATION_JSON)
            .content("{\"status\":\"closed\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.followUpOn").doesNotExist())
            .andExpect(jsonPath("$.internalNote").value("Call site manager"))
            .andExpect(jsonPath("$.followUpRevision").value(2));
        mockMvc.perform(patch(followUp).cookie(adminCookie).contentType(MediaType.APPLICATION_JSON)
            .content(plan.replace(":0}", ":2}")))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.code").value("closed-enquiry"));

        // Download PDF from backend
        MvcResult pdfRes = mockMvc.perform(
            get("/api/v1/admin/enquiries/" + enquiryId + "/pdf")
                .cookie(adminCookie)
        )
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_PDF))
            .andReturn();
        assertThat(new String(pdfRes.getResponse().getContentAsByteArray(), 0, 4)).isEqualTo("%PDF");

        // Provision secondary ADMIN user
        MvcResult addAdminRes = mockMvc.perform(
            post("/api/v1/admin/users")
                .cookie(adminCookie)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "email": "engineer.admin@isolative.example",
                      "displayName": "Testing Lead",
                      "password": "EngineerPassword#2026",
                      "role": "ADMIN"
                    }
                    """)
        ).andExpect(status().isCreated()).andReturn();
        long secondaryAdminId = objectMapper.readTree(addAdminRes.getResponse().getContentAsString())
            .get("id").asLong();

        // Secondary ADMIN login
        MvcResult secLoginRes = mockMvc.perform(
            post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"email":"engineer.admin@isolative.example","password":"EngineerPassword#2026"}
                    """)
        )
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.primaryAdmin").value(false))
            .andReturn();
        Cookie secCookie = secLoginRes.getResponse().getCookie("iepl_admin_token");
        assertThat(secCookie).isNotNull();

        // Secondary ADMIN cannot access admin user management (403 Forbidden)
        mockMvc.perform(get("/api/v1/admin/users").cookie(secCookie))
            .andExpect(status().isForbidden());

        // Secondary ADMIN can read enquiries
        mockMvc.perform(get("/api/v1/admin/enquiries").cookie(secCookie))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(1));

        // Primary Admin deletes enquiry and revokes secondary admin
        mockMvc.perform(delete("/api/v1/admin/enquiries/" + enquiryId).cookie(adminCookie))
            .andExpect(status().isNoContent());
        assertThat(enquiryRepository.findByEnquiryId(enquiryId)).isEmpty();
        assertThat(enquiryLockRepository.count()).isZero();

        mockMvc.perform(delete("/api/v1/admin/users/" + secondaryAdminId).cookie(adminCookie))
            .andExpect(status().isNoContent());

        // Revoked secondary admin token is rejected immediately
        mockMvc.perform(get("/api/v1/admin/enquiries").cookie(secCookie))
            .andExpect(status().isUnauthorized());
    }

    @Test
    void careerApplicationPersistenceAndAdminWorkflow() throws Exception {
        MvcResult submitRes = mockMvc.perform(
            post("/api/v1/careers/applications")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of(
                    "position", "Sr. Testing Engineer",
                    "applicantName", "Vikram Patil",
                    "email", "vikram.patil@example.com",
                    "phone", "+91 98220 11223",
                    "qualificationSummary", "B.E. Electrical with 5 years experience in 220 kV substation testing."
                )))
        )
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.applicationId").value(org.hamcrest.Matchers.matchesPattern("^IEPL-APP-\\d{8}-[A-Z0-9]{6}$")))
            .andExpect(jsonPath("$.status").value("new"))
            .andReturn();

        String applicationId = objectMapper.readTree(submitRes.getResponse().getContentAsString())
            .get("applicationId").asText();

        receipts.deliverPending();
        assertThat(greenMail.getReceivedMessages()).hasSize(1);
        var receipt = greenMail.getReceivedMessages()[0];
        assertThat(receipt.getAllRecipients()[0].toString()).isEqualTo("vikram.patil@example.com");
        assertThat(receipt.getContent().toString()).contains("Sr. Testing Engineer", applicationId);
        // Unauthenticated read denied
        mockMvc.perform(get("/api/v1/admin/careers/applications"))
            .andExpect(status().isUnauthorized());

        MvcResult loginResult = mockMvc.perform(
            post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"email":"rajeshwarigauri733@gmail.com","password":"TestAdminPassword#2026"}
                    """)
        ).andExpect(status().isOk()).andReturn();
        Cookie adminCookie = loginResult.getResponse().getCookie("iepl_admin_token");

        mockMvc.perform(get("/api/v1/admin/careers/applications").cookie(adminCookie))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(1))
            .andExpect(jsonPath("$[0].applicationId").value(applicationId));

        mockMvc.perform(
            patch("/api/v1/admin/careers/applications/" + applicationId + "/status")
                .cookie(adminCookie)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"status\":\"shortlisted\"}")
        )
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("shortlisted"));

        mockMvc.perform(
            delete("/api/v1/admin/careers/applications/" + applicationId)
                .cookie(adminCookie)
        ).andExpect(status().isNoContent());

        assertThat(careerApplicationRepository.findByApplicationId(applicationId)).isEmpty();
    }

    private org.springframework.test.web.servlet.ResultActions work(String role, String action, int revision,
            String detail, String fields) throws Exception {
        return mockMvc.perform(post("/api/v1/admin/work/IEPL-20260101-ABC123")
            .with(org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors
                .user("operator@example.org").roles(role))
            .contentType(MediaType.APPLICATION_JSON)
            .content("""
                {"action":"%s","revision":%d,"detail":"%s"%s}
                """.formatted(action, revision, detail, fields)));
    }

    @Test
    void workLifecycle() throws Exception {
        String admin = "ADMIN";
        String owner = "PRIMARY_ADMIN";
        String date = ",\"date\":\"" + java.time.LocalDate.now(java.time.ZoneId.of("Asia/Kolkata")) + "\"";
        String quote = date + ",\"amount\":1200.50";
        var enquiry = new com.isolative.backend.entity.ServiceEnquiry();
        enquiry.setEnquiryId("IEPL-20260101-ABC123");
        enquiry.setCustomerName("Test customer");
        enquiry.setCompanyName("Plant");
        enquiry.setEmail("plant@example.org");
        enquiry.setPhone("1234567890");
        enquiry.setServiceRequired("Testing");
        enquiry.setMessage("Please call back");
        enquiry.setDedupHash("a".repeat(64));
        enquiryRepository.saveAndFlush(enquiry);
        mockMvc.perform(get("/api/v1/admin/work")).andExpect(status().isUnauthorized());
        work(admin, "ACCEPT", 0, "premature", "").andExpect(status().isBadRequest());
        work(admin, "QUOTE", 0, "Relay test", quote).andExpect(status().isNoContent());
        work(admin, "QUOTE", 0, "Stale", quote).andExpect(status().isConflict());
        work(admin, "DECLINE", 1, "Price", "").andExpect(status().isNoContent());
        work(admin, "QUOTE", 2, "Revised scope", quote).andExpect(status().isNoContent());
        work(admin, "ACCEPT", 3, "PO 12", "").andExpect(status().isNoContent());
        work(admin, "SCHEDULE", 4, "Plant A", date + ",\"engineer\":\"Kiran\"").andExpect(status().isNoContent());
        work(admin, "COMPLETE", 5, "Passed", "").andExpect(status().isNoContent());
        work(admin, "INVOICE", 6, "Terms", date).andExpect(status().isForbidden());
        work(owner, "INVOICE", 6, "Terms", date).andExpect(status().isNoContent());
        work(owner, "PAYMENT", 7, "Bank 1", ",\"amount\":1200").andExpect(status().isNoContent());
        work(owner, "PAYMENT", 8, "Bank 1", ",\"amount\":0.50").andExpect(status().isBadRequest());
        work(owner, "PAYMENT", 8, "Bank 2", ",\"amount\":0.51").andExpect(status().isBadRequest());
        work(owner, "PAYMENT", 8, "Bank 2", ",\"amount\":0.50").andExpect(status().isNoContent());
        assertThat(enquiryRepository.findByEnquiryId(enquiry.getEnquiryId()).orElseThrow().getStatus().name()).isEqualTo("CLOSED");
        assertThat(greenMail.getReceivedMessages()).hasSize(9);
        assertThat(jdbc.queryForObject("SELECT count(*) FROM service_activity WHERE mail_state='SENT'", Integer.class)).isEqualTo(9);
        jdbc.update("DELETE FROM service_activity");
    }

    @Test
    void sitePublishing() throws Exception {
        var admin = org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors
            .user("editor@example.org").roles("ADMIN");
        var result = mockMvc.perform(get("/api/v1/site")).andExpect(status().isOk()).andReturn();
        var doc = objectMapper.readTree(result.getResponse().getContentAsByteArray());
        var contact = (com.fasterxml.jackson.databind.node.ObjectNode)doc.at("/content/SITE_CONFIG/contact");
        var jobs = (com.fasterxml.jackson.databind.node.ArrayNode)doc.at("/content/CAREER_OPENINGS");
        jobs.removeAll();
        contact.put("linkedInUrl","javascript:invalid");
        mockMvc.perform(patch("/api/v1/admin/site").contentType(MediaType.APPLICATION_JSON)
            .content(doc.toString())).andExpect(status().isUnauthorized());
        mockMvc.perform(patch("/api/v1/admin/site").with(admin).contentType(MediaType.APPLICATION_JSON)
            .content(doc.toString())).andExpect(status().isBadRequest());
        contact.put("linkedInUrl","https://example.org/");
        mockMvc.perform(patch("/api/v1/admin/site").with(admin).contentType(MediaType.APPLICATION_JSON)
            .content(doc.toString())).andExpect(status().isOk());
        mockMvc.perform(patch("/api/v1/admin/site").with(admin).contentType(MediaType.APPLICATION_JSON)
            .content(doc.toString())).andExpect(status().isConflict());
        mockMvc.perform(get("/api/v1/site?after=1")).andExpect(status().isNoContent());
        mockMvc.perform(post("/api/v1/careers/applications").contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(Map.of("position","Sr. Testing Engineer","applicantName","Example",
                "phone","1234567890","email","test@example.org")))).andExpect(status().isConflict());
        mockMvc.perform(post("/api/v1/admin/site/images").with(admin).contentType(MediaType.IMAGE_PNG)
            .content("invalid")).andExpect(status().isBadRequest());
        jdbc.update("UPDATE site_publication SET document=NULL,revision=0");
    }
}
