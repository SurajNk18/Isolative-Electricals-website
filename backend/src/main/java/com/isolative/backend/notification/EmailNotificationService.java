package com.isolative.backend.notification;

import com.isolative.backend.config.AppProperties;
import com.isolative.backend.entity.ServiceEnquiry;
import jakarta.mail.internet.InternetAddress;
import jakarta.mail.internet.MimeMessage;
import java.time.Duration;
import java.time.Instant;
import java.util.Optional;
import java.util.regex.Pattern;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class EmailNotificationService implements NotificationDispatcher {

    private static final Logger log = LoggerFactory.getLogger(EmailNotificationService.class);
    private static final Pattern SAFE_REPLY_TO_PATTERN =
        Pattern.compile("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$");

    private final EmailNotificationLogRepository logRepository;
    private final EnquiryEmailTemplateBuilder templateBuilder;
    private final EnquiryPdfGenerator pdfGenerator;
    private final JavaMailSender mailSender;
    private final AppProperties properties;

    @Value("${spring.mail.username:}")
    private String mailUsername;

    @Value("${spring.mail.password:}")
    private String mailPassword;

    @Value("${spring.mail.properties.mail.smtp.auth:true}")
    private boolean smtpAuthEnabled;

    public EmailNotificationService(
        EmailNotificationLogRepository logRepository,
        EnquiryEmailTemplateBuilder templateBuilder,
        EnquiryPdfGenerator pdfGenerator,
        JavaMailSender mailSender,
        AppProperties properties
    ) {
        this.logRepository = logRepository;
        this.templateBuilder = templateBuilder;
        this.pdfGenerator = pdfGenerator;
        this.mailSender = mailSender;
        this.properties = properties;
    }

    @Override
    public EmailNotificationResult dispatchEnquiryNotification(ServiceEnquiry enquiry) {
        AppProperties.Notification cfg = properties.getNotification();
        if (!cfg.isEnabled()) {
            return EmailNotificationResult.failed("notification-disabled");
        }

        String recipient = cfg.getRecipientEmail().trim();
        Optional<EmailNotificationLog> existingOpt = logRepository.findByEnquiryId(enquiry.getEnquiryId());
        if (existingOpt.isPresent()) {
            EmailNotificationLog existing = existingOpt.get();
            if (existing.getStatus() == NotificationStatus.SENT) {
                return EmailNotificationResult.duplicateSuppressed();
            }
            if (existing.getStatus() == NotificationStatus.PROCESSING
                && existing.getAttemptedAt() != null
                && Duration.between(existing.getAttemptedAt(), Instant.now()).toMinutes() < 2) {
                return EmailNotificationResult.duplicateSuppressed();
            }
        }

        Optional<EmailNotificationLog> dedupOpt = logRepository.findByDedupHash(enquiry.getDedupHash());
        if (dedupOpt.isPresent()) {
            NotificationStatus dedupStatus = dedupOpt.get().getStatus();
            if (dedupStatus == NotificationStatus.SENT || dedupStatus == NotificationStatus.PROCESSING) {
                return EmailNotificationResult.duplicateSuppressed();
            }
        }

        EmailNotificationLog logEntry = existingOpt.orElseGet(EmailNotificationLog::new);
        logEntry.setEnquiryId(enquiry.getEnquiryId());
        logEntry.setDedupHash(enquiry.getDedupHash());
        logEntry.setRecipient(recipient);
        logEntry.setStatus(NotificationStatus.PROCESSING);
        logEntry.setAttemptedAt(Instant.now());
        logEntry.setErrorMessage(null);
        logEntry = logRepository.save(logEntry);

        String configuredUser = mailUsername != null ? mailUsername.trim() : "";
        String configuredPass = mailPassword != null ? mailPassword.trim() : "";
        if (smtpAuthEnabled && (configuredUser.isEmpty() || configuredPass.isEmpty())) {
            String err = "SMTP credentials (SMTP_USER / SMTP_PASS) are not configured.";
            log.warn("Enquiry {} saved, skipping email dispatch: {}", enquiry.getEnquiryId(), err);
            markFailed(logEntry, err);
            return EmailNotificationResult.failed("smtp-not-configured");
        }

        try {
            byte[] pdfBytes = pdfGenerator.generate(enquiry);
            EnquiryEmailTemplateBuilder.EmailPayload emailPayload = templateBuilder.build(enquiry);

            MimeMessage mimeMessage = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true, "UTF-8");

            String fromAddress = !configuredUser.isEmpty()
                ? configuredUser
                : "noreply@isolativeelectricals.com";
            helper.setFrom(new InternetAddress(fromAddress, cfg.getFromName()));
            helper.setTo(recipient);
            helper.setSubject(emailPayload.subject());
            helper.setText(emailPayload.textBody(), emailPayload.htmlBody());

            if (isSafeReplyToEmail(enquiry.getEmail())) {
                helper.setReplyTo(enquiry.getEmail().trim());
            }

            helper.addAttachment(
                "Isolative-Enquiry-" + enquiry.getEnquiryId() + ".pdf",
                new ByteArrayResource(pdfBytes),
                "application/pdf"
            );

            mailSender.send(mimeMessage);

            logEntry.setStatus(NotificationStatus.SENT);
            logEntry.setSmtpMessageId(mimeMessage.getMessageID());
            logEntry.setSentAt(Instant.now());
            logEntry.setFailedAt(null);
            logEntry.setErrorMessage(null);
            logRepository.save(logEntry);

            log.info(
                "Service enquiry notification sent with PDF attachment: enquiryId={}, recipient={}",
                enquiry.getEnquiryId(),
                recipient
            );
            return EmailNotificationResult.sent();
        } catch (Exception ex) {
            String msg = ex.getMessage() != null ? ex.getMessage() : ex.getClass().getSimpleName();
            log.error("Failed to send service enquiry notification for {}: {}", enquiry.getEnquiryId(), msg, ex);
            markFailed(logEntry, msg);
            return EmailNotificationResult.failed("smtp-send-failed");
        }
    }

    @Override
    public byte[] generateEnquiryPdf(ServiceEnquiry enquiry) {
        return pdfGenerator.generate(enquiry);
    }

    @Override
    @Transactional(readOnly = true)
    public String getDeliveryStatusOrPending(String enquiryId) {
        return logRepository.findByEnquiryId(enquiryId)
            .map(entry -> entry.getStatus().name().toLowerCase())
            .orElse("pending");
    }

    private void markFailed(EmailNotificationLog logEntry, String rawMessage) {
        String truncated = rawMessage.length() > 500 ? rawMessage.substring(0, 500) : rawMessage;
        logEntry.setStatus(NotificationStatus.FAILED);
        logEntry.setFailedAt(Instant.now());
        logEntry.setErrorMessage(truncated);
        logRepository.save(logEntry);
    }

    private boolean isSafeReplyToEmail(String email) {
        if (email == null) return false;
        String trimmed = email.trim();
        return trimmed.length() <= 160 && SAFE_REPLY_TO_PATTERN.matcher(trimmed).matches();
    }
}
