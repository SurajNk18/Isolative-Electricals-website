package com.isolative.backend.dto;

import com.isolative.backend.entity.CareerApplicationStatus;
import jakarta.validation.constraints.NotNull;

public record CareerApplicationStatusUpdateRequest(
    @NotNull(message = "Status is required.")
    CareerApplicationStatus status
) {
}
