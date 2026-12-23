package com.isolative.backend.service;

import com.isolative.backend.dto.EnquiryCreateRequest;
import com.isolative.backend.dto.EnquiryResponse;
import com.isolative.backend.dto.FollowUpRequest;
import com.isolative.backend.repository.WorkRepository;
import com.isolative.backend.exception.ConflictException;
import com.isolative.backend.dto.EnquiryStatsResponse;
import com.isolative.backend.dto.EnquirySubmitResponse;
import com.isolative.backend.entity.EnquiryStatus;
import com.isolative.backend.entity.ServiceEnquiry;
import com.isolative.backend.exception.ResourceNotFoundException;
import com.isolative.backend.exception.ValidationException;
import com.isolative.backend.mapper.EnquiryMapper;
import com.isolative.backend.notification.EmailNotificationLog;
import com.isolative.backend.notification.EmailNotificationLogRepository;
import com.isolative.backend.notification.EmailNotificationResult;
import com.isolative.backend.notification.NotificationDispatcher;
import com.isolative.backend.repository.EnquiryLockRepository;
import com.isolative.backend.repository.ServiceEnquiryRepository;
import jakarta.persistence.criteria.Predicate;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HexFormat;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ServiceEnquiryServiceImpl implements ServiceEnquiryService {

    private static final String ID_CHARSET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    private static final ZoneId IST_ZONE = ZoneId.of("Asia/Kolkata");
    private static final DateTimeFormatter ID_DATE_FORMAT = DateTimeFormatter.ofPattern("yyyyMMdd");
    private static final DateTimeFormatter DISPLAY_FORMAT =
        DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm a", Locale.ENGLISH);
    private static final Pattern EMAIL_PATTERN = Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");

    private final SecureRandom secureRandom = new SecureRandom();

    private final ServiceEnquiryRepository enquiryRepository;
    private final EnquiryLockRepository enquiryLockRepository;
    private final EmailNotificationLogRepository notificationLogRepository;
    private final EnquiryPersistenceService persistenceService;
    private final TurnstileVerificationService turnstileVerificationService;
    private final RateLimitService rateLimitService;
    private final NotificationDispatcher notificationDispatcher;
    private final WorkRepository work;
    private final EnquiryMapper enquiryMapper;

    public ServiceEnquiryServiceImpl(
        ServiceEnquiryRepository enquiryRepository,
        EnquiryLockRepository enquiryLockRepository,
        EmailNotificationLogRepository notificationLogRepository,
        EnquiryPersistenceService persistenceService,
        TurnstileVerificationService turnstileVerificationService,
        RateLimitService rateLimitService,
        NotificationDispatcher notificationDispatcher,
        WorkRepository work,
        EnquiryMapper enquiryMapper
    ) {
        this.enquiryRepository = enquiryRepository;
        this.enquiryLockRepository = enquiryLockRepository;
        this.notificationLogRepository = notificationLogRepository;
        this.persistenceService = persistenceService;
        this.turnstileVerificationService = turnstileVerificationService;
        this.rateLimitService = rateLimitService;
        this.notificationDispatcher = notificationDispatcher;
        this.work = work;
        this.enquiryMapper = enquiryMapper;
    }

    @Override
    public EnquirySubmitResponse submitEnquiry(EnquiryCreateRequest request) {
        if (request.hp() != null && !request.hp().trim().isEmpty()) {
            throw new ValidationException(
                "rejected",
                "Unable to verify form submission. Please refresh the page and try again."
            );
        }

        String customerName = trimOrEmpty(request.customerName());
        String companyName = trimOrEmpty(request.companyName());
        String email = trimOrEmpty(request.email());
        String phone = trimOrEmpty(request.phone());
        String serviceRequired = trimOrEmpty(request.serviceRequired());
        String message = request.message() != null ? request.message().replace("\r\n", "\n").trim() : "";

        validateSanitizedFields(customerName, companyName, email, phone, serviceRequired, message);

        turnstileVerificationService.verify(request.captchaToken());

        Instant now = Instant.now();
        String dedupHash = computeDedupHash(email, phone, serviceRequired, message, now);

        // Pre-check lock before consuming rate limit if already locked
        rateLimitService.checkAndConsume(email);

        String enquiryId = generateUniqueEnquiryId(now);
        ServiceEnquiry saved = persistenceService.persistWithAtomicLock(
            enquiryId,
            customerName,
            companyName,
            email,
            phone,
            serviceRequired,
            message,
            dedupHash,
            now
        );

        // Authoritative backend email + PDF notification triggered strictly ONCE after DB commit
        EmailNotificationResult notificationResult = notificationDispatcher.dispatchEnquiryNotification(saved);
        String submittedAtDisplay = DISPLAY_FORMAT.format(saved.getSubmittedAt().atZone(IST_ZONE));

        return new EnquirySubmitResponse(
            saved.getEnquiryId(),
            saved.getSubmittedAt(),
            submittedAtDisplay,
            saved.getDedupHash(),
            notificationResult
        );
    }

    @Override
    @Transactional(readOnly = true)
    public List<EnquiryResponse> searchEnquiries(
        String query,
        EnquiryStatus status,
        String serviceRequired,
        LocalDate fromDate,
        LocalDate toDate
    ) {
        Specification<ServiceEnquiry> spec = (root, cq, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (status != null) {
                predicates.add(cb.equal(root.get("status"), status));
            }
            if (serviceRequired != null && !serviceRequired.isBlank() && !"all".equalsIgnoreCase(serviceRequired)) {
                predicates.add(cb.equal(root.get("serviceRequired"), serviceRequired.trim()));
            }
            if (fromDate != null) {
                Instant start = fromDate.atStartOfDay(IST_ZONE).toInstant();
                predicates.add(cb.greaterThanOrEqualTo(root.get("submittedAt"), start));
            }
            if (toDate != null) {
                Instant end = toDate.plusDays(1).atStartOfDay(IST_ZONE).toInstant().minusMillis(1);
                predicates.add(cb.lessThanOrEqualTo(root.get("submittedAt"), end));
            }
            if (query != null && !query.isBlank()) {
                String pattern = "%" + query.trim().toLowerCase(Locale.ROOT) + "%";
                predicates.add(
                    cb.or(
                        cb.like(cb.lower(root.get("enquiryId")), pattern),
                        cb.like(cb.lower(root.get("customerName")), pattern),
                        cb.like(cb.lower(root.get("companyName")), pattern),
                        cb.like(cb.lower(root.get("email")), pattern),
                        cb.like(cb.lower(root.get("phone")), pattern),
                        cb.like(cb.lower(root.get("serviceRequired")), pattern),
                        cb.like(cb.lower(root.get("message")), pattern)
                    )
                );
            }

            return cb.and(predicates.toArray(Predicate[]::new));
        };

        List<ServiceEnquiry> results = enquiryRepository.findAll(
            spec,
            Sort.by(Sort.Direction.DESC, "submittedAt")
        );
        if (results.isEmpty()) {
            return List.of();
        }

        List<String> ids = results.stream().map(ServiceEnquiry::getEnquiryId).toList();
        Map<String, String> deliveryStatusMap = notificationLogRepository.findByEnquiryIdIn(ids)
            .stream()
            .collect(Collectors.toMap(
                EmailNotificationLog::getEnquiryId,
                logEntry -> logEntry.getStatus().name().toLowerCase(Locale.ROOT),
                (a, b) -> a
            ));

        return results.stream()
            .map(e -> enquiryMapper.toResponse(
                e,
                deliveryStatusMap.getOrDefault(e.getEnquiryId(), "pending")
            ))
            .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public EnquiryStatsResponse getStats() {
        long total = enquiryRepository.count();
        long newCount = enquiryRepository.countByStatus(EnquiryStatus.NEW);
        long inReviewCount = enquiryRepository.countByStatus(EnquiryStatus.IN_REVIEW);
        long quotedCount = enquiryRepository.countByStatus(EnquiryStatus.QUOTED);
        long closedCount = enquiryRepository.countByStatus(EnquiryStatus.CLOSED);
        return new EnquiryStatsResponse(total, newCount, inReviewCount, quotedCount, closedCount);
    }

    @Override
    @Transactional(readOnly = true)
    public List<String> getDistinctServices() {
        return enquiryRepository.findDistinctServiceRequired();
    }

    @Override
    @Transactional
    public EnquiryResponse updateStatus(String enquiryId, EnquiryStatus status) {
        ServiceEnquiry entity = lockEnquiry(enquiryId);
        if (!work.history(entity.getEnquiryId()).isEmpty()) {
            throw new ConflictException("managed-status", "Use the service workflow to change this enquiry.");
        }
        if (status == EnquiryStatus.CLOSED && entity.getFollowUpOn() != null) {
            entity.recordFollowUp(null, entity.getInternalNote());
        }
        entity.setStatus(status);
        ServiceEnquiry updated = enquiryRepository.save(entity);
        String deliveryStatus = notificationDispatcher.getDeliveryStatusOrPending(enquiryId);
        return enquiryMapper.toResponse(updated, deliveryStatus);
    }

    private ServiceEnquiry lockEnquiry(String enquiryId) {
        return enquiryRepository.findForUpdateByEnquiryId(enquiryId)
            .orElseThrow(() -> new ResourceNotFoundException("Enquiry not found: " + enquiryId));
    }

    @Override
    @Transactional
    public EnquiryResponse saveFollowUp(String enquiryId, FollowUpRequest request) {
        ServiceEnquiry entity = lockEnquiry(enquiryId);
        if (request.followUpRevision() != entity.getFollowUpRevision()) {
            throw new ConflictException("stale-follow-up", "Another update was saved. Copy your note and refresh before editing.");
        }
        if (entity.getStatus() == EnquiryStatus.CLOSED && request.followUpOn() != null) {
            throw new ConflictException("closed-enquiry", "Reopen the enquiry before scheduling a follow-up.");
        }
        entity.recordFollowUp(request.followUpOn(), request.internalNote().strip());
        return enquiryMapper.toResponse(entity, notificationDispatcher.getDeliveryStatusOrPending(enquiryId));
    }

    @Override
    @Transactional
    public void deleteEnquiry(String enquiryId) {
        ServiceEnquiry entity = lockEnquiry(enquiryId);
        if (!work.history(entity.getEnquiryId()).isEmpty()) {
            throw new ConflictException("work-history", "Enquiries with service records cannot be deleted.");
        }
        notificationLogRepository.deleteByEnquiryId(entity.getEnquiryId());
        if (entity.getDedupHash() != null && !entity.getDedupHash().isBlank()) {
            enquiryLockRepository.deleteById(entity.getDedupHash());
        }
        enquiryRepository.delete(entity);
    }

    @Override
    @Transactional(readOnly = true)
    public byte[] exportEnquiryPdf(String enquiryId) {
        ServiceEnquiry entity = enquiryRepository.findByEnquiryId(enquiryId)
            .orElseThrow(() -> new ResourceNotFoundException("Enquiry not found: " + enquiryId));
        return notificationDispatcher.generateEnquiryPdf(entity);
    }

    private void validateSanitizedFields(
        String customerName,
        String companyName,
        String email,
        String phone,
        String serviceRequired,
        String message
    ) {
        if (customerName.length() < 2 || customerName.length() > 120) {
            throw new ValidationException("invalid-customer-name", "Name must be between 2 and 120 characters.");
        }
        if (companyName.length() > 150) {
            throw new ValidationException("invalid-company-name", "Company name must not exceed 150 characters.");
        }
        if (email.length() < 5 || email.length() > 160 || !EMAIL_PATTERN.matcher(email).matches()) {
            throw new ValidationException("invalid-email", "Please provide a valid business or personal email address.");
        }
        if (phone.length() < 7 || phone.length() > 30) {
            throw new ValidationException("invalid-phone", "Please provide a valid phone number (7-30 characters).");
        }
        if (serviceRequired.length() < 2 || serviceRequired.length() > 200) {
            throw new ValidationException("invalid-service", "Please select a valid service required.");
        }
        if (message.length() < 3 || message.length() > 3000) {
            throw new ValidationException("invalid-message", "Message must be between 3 and 3000 characters.");
        }
    }

    private String generateUniqueEnquiryId(Instant now) {
        ZonedDateTime istNow = now.atZone(IST_ZONE);
        String datePart = ID_DATE_FORMAT.format(istNow);
        for (int attempt = 0; attempt < 5; attempt++) {
            StringBuilder suffix = new StringBuilder(6);
            for (int i = 0; i < 6; i++) {
                suffix.append(ID_CHARSET.charAt(secureRandom.nextInt(ID_CHARSET.length())));
            }
            String candidate = "IEPL-" + datePart + "-" + suffix;
            if (!enquiryRepository.existsByEnquiryId(candidate)) {
                return candidate;
            }
        }
        throw new IllegalStateException("Failed to allocate unique enquiry ID.");
    }

    private String computeDedupHash(
        String email,
        String phone,
        String serviceRequired,
        String message,
        Instant now
    ) {
        long windowBucket = now.toEpochMilli() / (10L * 60L * 1000L);
        String canonical = String.join(
            "|",
            email.toLowerCase(Locale.ROOT),
            phone.replaceAll("\\s+", ""),
            serviceRequired,
            message.replaceAll("\\s+", " ").toLowerCase(Locale.ROOT),
            String.valueOf(windowBucket)
        );
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(canonical.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(hash);
        } catch (NoSuchAlgorithmException ex) {
            throw new IllegalStateException("SHA-256 unavailable", ex);
        }
    }

    private String trimOrEmpty(String value) {
        return value != null ? value.trim() : "";
    }
}
