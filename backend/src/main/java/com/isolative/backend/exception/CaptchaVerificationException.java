package com.isolative.backend.exception;

import org.springframework.http.HttpStatus;

public class CaptchaVerificationException extends ApiException {

    public CaptchaVerificationException(String code, String message) {
        super(HttpStatus.BAD_REQUEST, code, message);
    }
}
