package com.isolative.backend.service;

import com.isolative.backend.dto.CareerApplicationRequest;
import com.isolative.backend.dto.CareerApplicationResponse;
import com.isolative.backend.notification.VisitorReceipts;
import com.isolative.backend.entity.CareerApplication;
import com.isolative.backend.entity.CareerApplicationStatus;
import com.isolative.backend.exception.ResourceNotFoundException;
import com.isolative.backend.exception.ValidationException;
import com.isolative.backend.mapper.CareerApplicationMapper;
import com.isolative.backend.repository.CareerApplicationRepository;
import jakarta.persistence.criteria.Predicate;
import java.security.SecureRandom;
import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.regex.Pattern;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CareerApplicationServiceImpl implements CareerApplicationService {

    private static final String ID_CHARSET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    private static final ZoneId IST_ZONE = ZoneId.of("Asia/Kolkata");
    private static final DateTimeFormatter ID_DATE_FORMAT = DateTimeFormatter.ofPattern("yyyyMMdd");
    private static final Pattern EMAIL_PATTERN = Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");

    private final SecureRandom secureRandom = new SecureRandom();
    private final CareerApplicationRepository repository;
    private final RateLimitService rateLimitService;
    private final CareerApplicationMapper mapper;

    private final VisitorReceipts receipts;
    private final SiteService site;
    private final TurnstileVerificationService captcha;

    public CareerApplicationServiceImpl(
        VisitorReceipts receipts,
        SiteService site,
        TurnstileVerificationService captcha,
        CareerApplicationRepository repository,
        RateLimitService rateLimitService,
        CareerApplicationMapper mapper
    ) {
        this.receipts = receipts;
        this.site = site;
        this.captcha = captcha;
        this.repository = repository;
        this.rateLimitService = rateLimitService;
        this.mapper = mapper;
    }

    @Override
    @Transactional
    public CareerApplicationResponse submitApplication(CareerApplicationRequest request) {
        if (request.hp() != null && !request.hp().trim().isEmpty()) {
            throw new ValidationException("rejected", "Unable to verify application submission.");
        }

        String position = trimOrEmpty(request.position());
        String applicantName = trimOrEmpty(request.applicantName());
        String email = trimOrEmpty(request.email());
        String phone = trimOrEmpty(request.phone());
        String summary = request.qualificationSummary() != null
            ? request.qualificationSummary().replace("\r\n", "\n").trim()
            : "";

        if (position.length() < 2 || position.length() > 150) {
            throw new ValidationException("invalid-position", "Position must be between 2 and 150 characters.");
        }
        if (applicantName.length() < 2 || applicantName.length() > 120) {
            throw new ValidationException("invalid-name", "Full name must be between 2 and 120 characters.");
        }
        if (email.length() < 5 || email.length() > 160 || !EMAIL_PATTERN.matcher(email).matches()) {
            throw new ValidationException("invalid-email", "Please enter a valid email address.");
        }
        if (phone.length() < 7 || phone.length() > 30) {
            throw new ValidationException("invalid-phone", "Please provide a valid phone number.");
        }
        if (summary.length() > 3000) {
            throw new ValidationException("invalid-summary", "Qualification summary must not exceed 3000 characters.");
        }

        captcha.verify(request.captchaToken());
        site.checkOpening(position);
        rateLimitService.checkAndConsume(email);

        CareerApplication entity = new CareerApplication();
        entity.setApplicationId(generateApplicationId());
        entity.setPosition(position);
        entity.setApplicantName(applicantName);
        entity.setEmail(email);
        entity.setPhone(phone);
        entity.setQualificationSummary(summary);
        entity.setStatus(CareerApplicationStatus.NEW);

        CareerApplication saved = repository.save(entity);
        receipts.enqueue(saved.getApplicationId(), "CAREER");
        return mapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<CareerApplicationResponse> searchApplications(String query, CareerApplicationStatus status) {
        Specification<CareerApplication> spec = (root, cq, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            if (status != null) {
                predicates.add(cb.equal(root.get("status"), status));
            }
            if (query != null && !query.isBlank()) {
                String pattern = "%" + query.trim().toLowerCase(Locale.ROOT) + "%";
                predicates.add(
                    cb.or(
                        cb.like(cb.lower(root.get("applicationId")), pattern),
                        cb.like(cb.lower(root.get("applicantName")), pattern),
                        cb.like(cb.lower(root.get("position")), pattern),
                        cb.like(cb.lower(root.get("email")), pattern),
                        cb.like(cb.lower(root.get("phone")), pattern),
                        cb.like(cb.lower(root.get("qualificationSummary")), pattern)
                    )
                );
            }
            return cb.and(predicates.toArray(Predicate[]::new));
        };

        return repository.findAll(spec, Sort.by(Sort.Direction.DESC, "submittedAt"))
            .stream()
            .map(mapper::toResponse)
            .toList();
    }

    @Override
    @Transactional
    public CareerApplicationResponse updateStatus(String applicationId, CareerApplicationStatus status) {
        CareerApplication entity = repository.findByApplicationId(applicationId)
            .orElseThrow(() -> new ResourceNotFoundException("Career application not found: " + applicationId));
        entity.setStatus(status);
        return mapper.toResponse(repository.save(entity));
    }

    @Override
    @Transactional
    public void deleteApplication(String applicationId) {
        CareerApplication entity = repository.findByApplicationId(applicationId)
            .orElseThrow(() -> new ResourceNotFoundException("Career application not found: " + applicationId));
        repository.delete(entity);
    }

    private String generateApplicationId() {
        String datePart = ID_DATE_FORMAT.format(Instant.now().atZone(IST_ZONE));
        StringBuilder suffix = new StringBuilder(6);
        for (int i = 0; i < 6; i++) {
            suffix.append(ID_CHARSET.charAt(secureRandom.nextInt(ID_CHARSET.length())));
        }
        return "IEPL-APP-" + datePart + "-" + suffix;
    }

    private String trimOrEmpty(String value) {
        return value != null ? value.trim() : "";
    }
}
