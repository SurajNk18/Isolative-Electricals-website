package com.isolative.backend.entity;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import java.util.Locale;

public enum CareerApplicationStatus {
    NEW("new"),
    REVIEWED("reviewed"),
    SHORTLISTED("shortlisted"),
    REJECTED("rejected");

    private final String apiValue;

    CareerApplicationStatus(String apiValue) {
        this.apiValue = apiValue;
    }

    @JsonValue
    public String getApiValue() {
        return apiValue;
    }

    @JsonCreator
    public static CareerApplicationStatus fromValue(String raw) {
        if (raw == null || raw.isBlank()) {
            throw new IllegalArgumentException("Application status must not be blank.");
        }
        String normalized = raw.trim().toLowerCase(Locale.ROOT);
        return switch (normalized) {
            case "new" -> NEW;
            case "reviewed" -> REVIEWED;
            case "shortlisted" -> SHORTLISTED;
            case "rejected" -> REJECTED;
            default -> throw new IllegalArgumentException("Invalid career application status: " + raw);
        };
    }
}
