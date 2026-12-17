package com.isolative.backend.entity;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import java.util.Locale;

public enum EnquiryStatus {
    NEW("new"),
    IN_REVIEW("in-review"),
    QUOTED("quoted"),
    CLOSED("closed");

    private final String apiValue;

    EnquiryStatus(String apiValue) {
        this.apiValue = apiValue;
    }

    @JsonValue
    public String getApiValue() {
        return apiValue;
    }

    @JsonCreator
    public static EnquiryStatus fromValue(String raw) {
        if (raw == null || raw.isBlank()) {
            throw new IllegalArgumentException("Status must not be blank.");
        }
        String normalized = raw.trim().toLowerCase(Locale.ROOT);
        return switch (normalized) {
            case "new" -> NEW;
            case "in-review", "in_review" -> IN_REVIEW;
            case "quoted" -> QUOTED;
            case "closed" -> CLOSED;
            default -> throw new IllegalArgumentException("Invalid enquiry status: " + raw);
        };
    }
}
