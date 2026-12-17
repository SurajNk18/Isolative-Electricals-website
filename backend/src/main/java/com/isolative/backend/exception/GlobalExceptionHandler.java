package com.isolative.backend.exception;

import com.isolative.backend.dto.ApiErrorResponse;
import jakarta.servlet.http.HttpServletRequest;
import java.util.LinkedHashMap;
import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    @ExceptionHandler(DuplicateEnquiryException.class)
    public ResponseEntity<ApiErrorResponse> handleDuplicateEnquiry(
        DuplicateEnquiryException ex,
        HttpServletRequest request
    ) {
        return ResponseEntity.status(ex.getStatus())
            .body(
                ApiErrorResponse.withExistingEnquiryId(
                    ex.getStatus().value(),
                    ex.getStatus().getReasonPhrase(),
                    ex.getCode(),
                    ex.getMessage(),
                    request.getRequestURI(),
                    ex.getExistingEnquiryId()
                )
            );
    }

    @ExceptionHandler(ApiException.class)
    public ResponseEntity<ApiErrorResponse> handleApiException(
        ApiException ex,
        HttpServletRequest request
    ) {
        return ResponseEntity.status(ex.getStatus())
            .body(
                ApiErrorResponse.of(
                    ex.getStatus().value(),
                    ex.getStatus().getReasonPhrase(),
                    ex.getCode(),
                    ex.getMessage(),
                    request.getRequestURI()
                )
            );
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiErrorResponse> handleValidationErrors(
        MethodArgumentNotValidException ex,
        HttpServletRequest request
    ) {
        Map<String, String> fieldErrors = new LinkedHashMap<>();
        for (FieldError fieldError : ex.getBindingResult().getFieldErrors()) {
            fieldErrors.putIfAbsent(fieldError.getField(), fieldError.getDefaultMessage());
        }
        String firstMessage = fieldErrors.values().stream()
            .findFirst()
            .orElse("Request validation failed.");

        return ResponseEntity.badRequest()
            .body(
                ApiErrorResponse.withFieldErrors(
                    HttpStatus.BAD_REQUEST.value(),
                    HttpStatus.BAD_REQUEST.getReasonPhrase(),
                    "validation-error",
                    firstMessage,
                    request.getRequestURI(),
                    fieldErrors
                )
            );
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ApiErrorResponse> handleUnreadableJson(
        HttpMessageNotReadableException ex,
        HttpServletRequest request
    ) {
        log.debug("Rejected malformed or unknown-property JSON payload on {}: {}", request.getRequestURI(), ex.getMessage());
        return ResponseEntity.badRequest()
            .body(
                ApiErrorResponse.of(
                    HttpStatus.BAD_REQUEST.value(),
                    HttpStatus.BAD_REQUEST.getReasonPhrase(),
                    "malformed-or-invalid-payload",
                    "Invalid request payload or unsupported fields supplied.",
                    request.getRequestURI()
                )
            );
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<ApiErrorResponse> handleDataIntegrity(
        DataIntegrityViolationException ex,
        HttpServletRequest request
    ) {
        log.warn("Data integrity violation on {}: {}", request.getRequestURI(), ex.getMostSpecificCause().getMessage());
        return ResponseEntity.status(HttpStatus.CONFLICT)
            .body(
                ApiErrorResponse.of(
                    HttpStatus.CONFLICT.value(),
                    HttpStatus.CONFLICT.getReasonPhrase(),
                    "data-conflict",
                    "A conflicting record already exists.",
                    request.getRequestURI()
                )
            );
    }

    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<ApiErrorResponse> handleAuthError(
        AuthenticationException ex,
        HttpServletRequest request
    ) {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
            .body(
                ApiErrorResponse.of(
                    HttpStatus.UNAUTHORIZED.value(),
                    HttpStatus.UNAUTHORIZED.getReasonPhrase(),
                    "unauthorized",
                    "Invalid credentials or unauthenticated request.",
                    request.getRequestURI()
                )
            );
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<ApiErrorResponse> handleAccessDenied(
        AccessDeniedException ex,
        HttpServletRequest request
    ) {
        return ResponseEntity.status(HttpStatus.FORBIDDEN)
            .body(
                ApiErrorResponse.of(
                    HttpStatus.FORBIDDEN.value(),
                    HttpStatus.FORBIDDEN.getReasonPhrase(),
                    "forbidden",
                    "You do not have permission to perform this action.",
                    request.getRequestURI()
                )
            );
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiErrorResponse> handleGenericError(
        Exception ex,
        HttpServletRequest request
    ) {
        log.error("Unhandled server error on {}", request.getRequestURI(), ex);
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(
                ApiErrorResponse.of(
                    HttpStatus.INTERNAL_SERVER_ERROR.value(),
                    HttpStatus.INTERNAL_SERVER_ERROR.getReasonPhrase(),
                    "internal-error",
                    "An unexpected internal error occurred. Please try again later.",
                    request.getRequestURI()
                )
            );
    }
}
