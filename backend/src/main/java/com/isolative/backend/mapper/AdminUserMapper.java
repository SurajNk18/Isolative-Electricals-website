package com.isolative.backend.mapper;

import com.isolative.backend.dto.AdminUserResponse;
import com.isolative.backend.dto.AuthUserResponse;
import com.isolative.backend.entity.AdminRole;
import com.isolative.backend.entity.AdminUser;
import org.springframework.stereotype.Component;

@Component
public class AdminUserMapper {

    public AdminUserResponse toAdminResponse(AdminUser entity) {
        String addedByEmail = entity.getAddedBy() != null ? entity.getAddedBy().getEmail() : "System";
        return new AdminUserResponse(
            entity.getId(),
            entity.getEmail(),
            entity.getDisplayName(),
            entity.getRole(),
            entity.isEnabled(),
            addedByEmail,
            entity.getCreatedAt()
        );
    }

    public AuthUserResponse toAuthResponse(AdminUser entity) {
        return new AuthUserResponse(
            entity.getId(),
            entity.getEmail(),
            entity.getDisplayName(),
            entity.getRole(),
            entity.getRole() == AdminRole.PRIMARY_ADMIN
        );
    }
}
