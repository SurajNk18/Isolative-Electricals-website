package com.isolative.backend.dto;

public record EnquiryStatsResponse(
    long total,
    long newCount,
    long inReviewCount,
    long quotedCount,
    long closedCount
) {
}
