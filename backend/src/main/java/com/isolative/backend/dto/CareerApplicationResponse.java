package com.isolative.backend.dto;

import com.isolative.backend.entity.CareerApplicationStatus;
import java.time.Instant;

public record CareerApplicationResponse(
    String applicationId,
    String position,
    String applicantName,
    String email,
    String phone,
    String qualificationSummary,
    CareerApplicationStatus status,
    Instant submittedAt
) {
}
