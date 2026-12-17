package com.isolative.backend.service;

import com.isolative.backend.dto.AdminCreateRequest;
import com.isolative.backend.dto.AdminUserResponse;
import com.isolative.backend.dto.AuthUserResponse;
import java.util.List;

public interface AdminUserService {

    AuthUserResponse getAuthenticatedProfile(String email);

    List<AdminUserResponse> listAdmins();

    AdminUserResponse createAdmin(AdminCreateRequest request, String actingAdminEmail);

    void revokeAdmin(Long adminId, String actingAdminEmail);
}
