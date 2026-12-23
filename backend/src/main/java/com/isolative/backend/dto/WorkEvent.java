package com.isolative.backend.dto;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;

public record WorkEvent(
    String enquiryId, int revision, WorkAction.Kind action, String actor, Instant recordedAt,
    String detail, BigDecimal amount, LocalDate date, String engineer, String mailState
) {}
