package com.isolative.backend.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public record WorkAction(
    @NotNull Kind action,
    @NotNull @PositiveOrZero Integer revision,
    @NotBlank @Size(max = 2000) String detail,
    @Positive @Digits(integer = 11, fraction = 2) BigDecimal amount,
    LocalDate date,
    @Size(max = 100) String engineer
) {
    public enum Kind { QUOTE, ACCEPT, DECLINE, SCHEDULE, COMPLETE, INVOICE, PAYMENT, CANCEL }
}
