package com.isolative.backend.notification;

import com.isolative.backend.config.AppProperties;
import com.isolative.backend.repository.CareerApplicationRepository;
import com.isolative.backend.repository.ServiceEnquiryRepository;
import com.isolative.backend.service.SiteService;
import java.sql.Timestamp;
import java.time.Instant;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

@Service
public class VisitorReceipts {
    private final JdbcTemplate db;
    private final JavaMailSender sender;
    private final ServiceEnquiryRepository enquiries;
    private final CareerApplicationRepository applications;
    private final AppProperties properties;
    private final String from;
    private final SiteService site;

    public VisitorReceipts(JdbcTemplate db, JavaMailSender sender, ServiceEnquiryRepository enquiries,
            CareerApplicationRepository applications, AppProperties properties, SiteService site,
            @Value("${spring.mail.username:}") String from) {
        this.db = db;
        this.sender = sender;
        this.enquiries = enquiries;
        this.applications = applications;
        this.properties = properties;
        this.site = site;
        this.from = from;
    }

    @Transactional(propagation = Propagation.MANDATORY)
    public void enqueue(String reference, String kind) {
        if (properties.getNotification().isEnabled()) {
            db.update("INSERT INTO visitor_receipt(reference_id,kind,delivery_state) VALUES (?,?,'PENDING')",
                reference,kind);
        }
    }

    private record Ticket(String id, String kind, int attempts) {}

    @Scheduled(fixedDelayString="${receipts.interval:5000}", initialDelayString="${receipts.interval:5000}")
    public void deliverPending() {
        if (!properties.getNotification().isEnabled()) return;
        var tickets = db.query("""
            SELECT reference_id,kind,attempts FROM visitor_receipt
            WHERE delivery_state IN ('PENDING','SENDING') AND next_attempt<=CURRENT_TIMESTAMP(3)
            ORDER BY next_attempt LIMIT 20
            """, (r,i) -> new Ticket(r.getString(1),r.getString(2),r.getInt(3)));
        for (Ticket ticket : tickets) deliver(ticket);
    }

    private void deliver(Ticket ticket) {
        int claimed = db.update("""
            UPDATE visitor_receipt SET delivery_state='SENDING', attempts=attempts+1, next_attempt=?
            WHERE reference_id=? AND attempts=? AND delivery_state IN ('PENDING','SENDING')
            AND next_attempt<=CURRENT_TIMESTAMP(3)
            """, Timestamp.from(Instant.now().plusSeconds(300)),ticket.id(),ticket.attempts());
        if (claimed != 1) return;
        String state;
        try {
            SimpleMailMessage mail = compose(ticket);
            if (mail == null) state = "CANCELLED";
            else {
                sender.send(mail);
                state = "SENT";
            }
        } catch (RuntimeException failure) {
            state = ticket.attempts() >= 3 ? "FAILED" : "PENDING";
            LoggerFactory.getLogger(VisitorReceipts.class).warn("Receipt {} attempt {} failed", ticket.id(), ticket.attempts()+1);
        }
        db.update("""
            UPDATE visitor_receipt SET delivery_state=?,next_attempt=? WHERE reference_id=? AND attempts=?
            """,state,Timestamp.from(Instant.now().plusSeconds(60L*(ticket.attempts()+1))),ticket.id(),ticket.attempts()+1);
    }

    private SimpleMailMessage compose(Ticket ticket) {
        var mail = new SimpleMailMessage();
        if (!from.isBlank()) mail.setFrom(from);
        var content = site.read(-1).content();
        var company = content.path("SITE_CONFIG").path("companyName").asText();
        if ("CAREER".equals(ticket.kind())) {
            var entry = applications.findByApplicationId(ticket.id()).orElse(null);
            if (entry == null) return null;
            mail.setTo(entry.getEmail());
            mail.setSubject("Application received | " + entry.getPosition() + " | " + ticket.id());
            mail.setText("""
                Thank you for applying to %s.

                Position: %s
                Application reference: %s

                Our recruitment team will review your application and contact you if you are shortlisted.
                Please include this reference in any correspondence about this position.

                Recruitment team
                %s
                """.formatted(company,entry.getPosition(),ticket.id(),company));
        } else {
            var entry = enquiries.findByEnquiryId(ticket.id()).orElse(null);
            if (entry == null) return null;
            mail.setTo(entry.getEmail());
            String topic = entry.getServiceRequired();
            // Only include trusted catalog labels, never arbitrary public links or message text.
            boolean known = topic.equals("Multiple / Turnkey Testing & Commissioning");
            for (var row : content.path("SERVICES_LIST")) known |= topic.equals(row.path("title").asText());
            for (var row : content.path("EQUIPMENT_LIST")) known |= topic.equals(row.path("name").asText());
            for (var row : content.path("FOOTER_SERVICES")) known |= topic.equals(row.path("serviceName").asText());
            for (var row : content.path("PROJECTS_LIST")) known |= topic.equals("Project Testing: " + row.path("projectName").asText());
            for (var row : content.path("INDUSTRIES_LIST")) known |= topic.equals(row.path("name").asText());
            if (!known) topic = "our electrical engineering services";
            mail.setSubject("Thank you for your enquiry | " + ticket.id());
            mail.setText("""
                Thank you for your interest in %s.

                We have received your request at %s. Our team will review the details and contact you
                to discuss your requirements and any quotation you requested.

                Enquiry reference: %s
                Please keep this number for correspondence.

                %s
                """.formatted(topic,company,ticket.id(),company));
        }
        return mail;
    }
}
