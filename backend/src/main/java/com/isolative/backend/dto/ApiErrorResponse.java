package com.isolative.backend.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.time.Instant;
import java.util.Map;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record ApiErrorResponse(
    Instant timestamp,
    int status,
    String error,
    String code,
    String message,
    String path,
    String existingEnquiryId,
    Map<String, String> fieldErrors
) {
    public static ApiErrorResponse of(
        int status,
        String error,
        String code,
        String message,
        String path
    ) {
        return new ApiErrorResponse(Instant.now(), status, error, code, message, path, null, null);
    }

    public static ApiErrorResponse withExistingEnquiryId(
        int status,
        String error,
        String code,
        String message,
        String path,
        String existingEnquiryId
    ) {
        return new ApiErrorResponse(
            Instant.now(),
            status,
            error,
            code,
            message,
            path,
            existingEnquiryId,
            null
        );
    }

    public static ApiErrorResponse withFieldErrors(
        int status,
        String error,
        String code,
        String message,
        String path,
        Map<String, String> fieldErrors
    ) {
        return new ApiErrorResponse(
            Instant.now(),
            status,
            error,
            code,
            message,
            path,
            null,
            fieldErrors
        );
    }
}
