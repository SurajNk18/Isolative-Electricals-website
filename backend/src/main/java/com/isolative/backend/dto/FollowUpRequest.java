package com.isolative.backend.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record FollowUpRequest(
    LocalDate followUpOn,
    @NotNull @Size(max = 1000) String internalNote,
    @NotNull @PositiveOrZero Long followUpRevision
) {}
