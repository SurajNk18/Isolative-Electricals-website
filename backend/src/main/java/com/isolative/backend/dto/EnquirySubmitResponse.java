package com.isolative.backend.dto;

import com.isolative.backend.notification.EmailNotificationResult;
import java.time.Instant;

public record EnquirySubmitResponse(
    String enquiryId,
    Instant submittedAt,
    String submittedAtDisplay,
    String dedupHash,
    EmailNotificationResult emailNotification
) {
}
