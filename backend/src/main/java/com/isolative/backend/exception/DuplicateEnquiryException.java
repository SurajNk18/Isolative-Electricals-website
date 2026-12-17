package com.isolative.backend.exception;

import org.springframework.http.HttpStatus;

public class DuplicateEnquiryException extends ApiException {

    private final String existingEnquiryId;

    public DuplicateEnquiryException(String message, String existingEnquiryId) {
        super(HttpStatus.CONFLICT, "duplicate-enquiry", message);
        this.existingEnquiryId = existingEnquiryId;
    }

    public String getExistingEnquiryId() {
        return existingEnquiryId;
    }
}
