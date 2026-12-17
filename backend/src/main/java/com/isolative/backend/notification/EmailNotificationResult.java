package com.isolative.backend.notification;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record EmailNotificationResult(
    boolean delivered,
    boolean duplicate,
    String errorCode
) {
    public static EmailNotificationResult sent() {
        return new EmailNotificationResult(true, false, null);
    }

    public static EmailNotificationResult duplicateSuppressed() {
        return new EmailNotificationResult(true, true, null);
    }

    public static EmailNotificationResult failed(String errorCode) {
        return new EmailNotificationResult(false, false, errorCode);
    }
}
