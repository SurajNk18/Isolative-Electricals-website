package com.isolative.backend.notification;

import com.isolative.backend.repository.WorkRepository;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.event.TransactionalEventListener;

@Component
public class WorkMail {
    public record Notice(String id, int revision, String action) {}
    private final JavaMailSender sender;
    private final WorkRepository repository;
    private final String recipient;
    private final String from;

    public WorkMail(JavaMailSender sender, WorkRepository repository,
                    @Value("${WORKFLOW_ALERT_EMAIL:}") String recipient,
                    @Value("${spring.mail.username:}") String from) {
        this.sender = sender;
        this.repository = repository;
        this.recipient = recipient;
        this.from = from;
    }

    public boolean enabled() { return !recipient.isBlank(); }

    @TransactionalEventListener
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void send(Notice notice) {
        String result;
        try {
            SimpleMailMessage mail = new SimpleMailMessage();
            mail.setTo(recipient);
            if (!from.isBlank()) mail.setFrom(from);
            mail.setSubject("Service update " + notice.id());
            mail.setText("Recorded " + notice.action() + " for " + notice.id()
                + ". Open Admin > Enquiries for details.");
            sender.send(mail);
            result = "SENT";
        } catch (RuntimeException error) {
            LoggerFactory.getLogger(WorkMail.class).warn("Workflow notification failed for {}", notice.id());
            result = "FAILED";
        }
        repository.delivery(notice.id(), notice.revision(), result);
    }
}
