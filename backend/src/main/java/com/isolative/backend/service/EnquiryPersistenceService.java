package com.isolative.backend.service;

import com.isolative.backend.notification.VisitorReceipts;
import com.isolative.backend.entity.EnquiryLock;
import com.isolative.backend.entity.EnquiryStatus;
import com.isolative.backend.entity.ServiceEnquiry;
import com.isolative.backend.exception.DuplicateEnquiryException;
import com.isolative.backend.repository.EnquiryLockRepository;
import com.isolative.backend.repository.ServiceEnquiryRepository;
import java.time.Instant;
import java.util.Optional;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class EnquiryPersistenceService {

    private final ServiceEnquiryRepository enquiryRepository;
    private final EnquiryLockRepository enquiryLockRepository;

    private final VisitorReceipts receipts;

    public EnquiryPersistenceService(
        VisitorReceipts receipts,
        ServiceEnquiryRepository enquiryRepository,
        EnquiryLockRepository enquiryLockRepository
    ) {
        this.receipts = receipts;
        this.enquiryRepository = enquiryRepository;
        this.enquiryLockRepository = enquiryLockRepository;
    }

    @Transactional
    public ServiceEnquiry persistWithAtomicLock(
        String enquiryId,
        String customerName,
        String companyName,
        String email,
        String phone,
        String serviceRequired,
        String message,
        String dedupHash,
        Instant submittedAt
    ) {
        Optional<EnquiryLock> existingLock = enquiryLockRepository.findById(dedupHash);
        if (existingLock.isPresent()) {
            String existingId = existingLock.get().getEnquiryId();
            throw new DuplicateEnquiryException(
                "This exact enquiry has already been recorded (Reference ID: " + existingId + ").",
                existingId
            );
        }

        ServiceEnquiry enquiry = new ServiceEnquiry();
        enquiry.setEnquiryId(enquiryId);
        enquiry.setCustomerName(customerName);
        enquiry.setCompanyName(companyName);
        enquiry.setEmail(email);
        enquiry.setPhone(phone);
        enquiry.setServiceRequired(serviceRequired);
        enquiry.setMessage(message);
        enquiry.setDedupHash(dedupHash);
        enquiry.setStatus(EnquiryStatus.NEW);
        enquiry.setSubmittedAt(submittedAt);

        try {
            ServiceEnquiry saved = enquiryRepository.saveAndFlush(enquiry);
            EnquiryLock lock = new EnquiryLock(dedupHash, saved.getEnquiryId(), submittedAt);
            enquiryLockRepository.saveAndFlush(lock);
            receipts.enqueue(saved.getEnquiryId(), "ENQUIRY");
            return saved;
        } catch (DataIntegrityViolationException ex) {
            String existingId = enquiryLockRepository.findById(dedupHash)
                .map(EnquiryLock::getEnquiryId)
                .orElse(null);
            throw new DuplicateEnquiryException(
                existingId != null
                    ? "This exact enquiry has already been recorded (Reference ID: " + existingId + ")."
                    : "A duplicate enquiry with identical details was already received within the last 10 minutes. Our team will reach out to you shortly.",
                existingId
            );
        }
    }
}
