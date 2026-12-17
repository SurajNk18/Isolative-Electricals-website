package com.isolative.backend.dto;

import com.isolative.backend.entity.AdminRole;
import java.time.Instant;

public record AdminUserResponse(
    Long id,
    String email,
    String displayName,
    AdminRole role,
    boolean enabled,
    String addedByEmail,
    Instant createdAt
) {
}
