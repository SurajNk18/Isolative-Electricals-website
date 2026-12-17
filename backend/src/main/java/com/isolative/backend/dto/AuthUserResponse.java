package com.isolative.backend.dto;

import com.isolative.backend.entity.AdminRole;

public record AuthUserResponse(
    Long id,
    String email,
    String displayName,
    AdminRole role,
    boolean primaryAdmin
) {
}
