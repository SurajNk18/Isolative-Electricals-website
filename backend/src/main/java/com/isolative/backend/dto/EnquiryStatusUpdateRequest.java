package com.isolative.backend.dto;

import com.isolative.backend.entity.EnquiryStatus;
import jakarta.validation.constraints.NotNull;

public record EnquiryStatusUpdateRequest(
    @NotNull(message = "Status is required.")
    EnquiryStatus status
) {
}
