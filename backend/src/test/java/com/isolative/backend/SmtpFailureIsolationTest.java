package com.isolative.backend;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.isolative.backend.notification.EmailNotificationLog;
import com.isolative.backend.notification.EmailNotificationLogRepository;
import com.isolative.backend.notification.NotificationStatus;
import com.isolative.backend.repository.ServiceEnquiryRepository;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@TestPropertySource(properties = {
    "spring.mail.port=39999",
    "spring.datasource.url=jdbc:h2:mem:isolative_smtp_fail_test;MODE=MySQL;DATABASE_TO_LOWER=TRUE;DB_CLOSE_DELAY=-1"
})
class SmtpFailureIsolationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private ServiceEnquiryRepository enquiryRepository;

    @Autowired
    private EmailNotificationLogRepository notificationLogRepository;

    @Autowired
    private com.isolative.backend.notification.VisitorReceipts receipts;

    @Autowired
    private org.springframework.jdbc.core.JdbcTemplate db;

    @Test
    void enquiryStillPersistsWhenSmtpServerIsUnreachable() throws Exception {
        MvcResult result = mockMvc.perform(
            post("/api/v1/enquiries")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of(
                    "customerName", "Meera Joshi",
                    "companyName", "Pune Power Infra",
                    "email", "meera.joshi@example.com",
                    "phone", "+91 97665 11111",
                    "serviceRequired", "CT Testing & Analysis",
                    "message", "CT analyzer testing required for 132 kV switchyard."
                )))
        )
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.emailNotification.delivered").value(false))
            .andExpect(jsonPath("$.emailNotification.errorCode").value("smtp-send-failed"))
            .andReturn();

        JsonNode json = objectMapper.readTree(result.getResponse().getContentAsString());
        String enquiryId = json.get("enquiryId").asText();

        assertThat(enquiryRepository.findByEnquiryId(enquiryId)).isPresent();
        EmailNotificationLog log = notificationLogRepository.findByEnquiryId(enquiryId).orElseThrow();
        assertThat(log.getStatus()).isEqualTo(NotificationStatus.FAILED);
        assertThat(log.getFailedAt()).isNotNull();
        assertThat(log.getErrorMessage()).isNotBlank();
        receipts.deliverPending();
        assertThat(db.queryForObject("SELECT delivery_state FROM visitor_receipt WHERE reference_id=?",
            String.class, enquiryId)).isEqualTo("PENDING");
        assertThat(db.queryForObject("SELECT attempts FROM visitor_receipt WHERE reference_id=?",
            Integer.class, enquiryId)).isEqualTo(1);
    }
}
