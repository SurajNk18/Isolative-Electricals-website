package com.isolative.backend.dto;

import com.isolative.backend.entity.EnquiryStatus;
import java.time.Instant;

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
    String emailDeliveryStatus
) {
}
