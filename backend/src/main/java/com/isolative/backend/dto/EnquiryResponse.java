package com.isolative.backend.dto;

import com.isolative.backend.entity.EnquiryStatus;
import java.time.Instant;
import java.time.LocalDate;

public record EnquiryResponse(
    String enquiryId,
    String customerName,
    String companyName,
    String email,
    String phone,
    String serviceRequired,
    String message,
    Instant submittedAt,
    String dedupHash,
    EnquiryStatus status,
    LocalDate followUpOn,
    String internalNote,
    long followUpRevision,
    String emailDeliveryStatus
) {
}
