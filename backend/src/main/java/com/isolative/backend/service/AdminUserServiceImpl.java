package com.isolative.backend.service;

import com.isolative.backend.dto.AdminCreateRequest;
import com.isolative.backend.dto.AdminUserResponse;
import com.isolative.backend.dto.AuthUserResponse;
import com.isolative.backend.entity.AdminRole;
import com.isolative.backend.entity.AdminUser;
import com.isolative.backend.exception.ConflictException;
import com.isolative.backend.exception.ForbiddenOperationException;
import com.isolative.backend.exception.ResourceNotFoundException;
import com.isolative.backend.mapper.AdminUserMapper;
import com.isolative.backend.repository.AdminUserRepository;
import java.util.List;
import java.util.Locale;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AdminUserServiceImpl implements AdminUserService {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final AdminUserMapper mapper;

    public AdminUserServiceImpl(
        AdminUserRepository adminUserRepository,
        PasswordEncoder passwordEncoder,
        AdminUserMapper mapper
    ) {
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
        this.mapper = mapper;
    }

    @Override
    @Transactional(readOnly = true)
    public AuthUserResponse getAuthenticatedProfile(String email) {
        AdminUser user = adminUserRepository.findByEmailIgnoreCase(email)
            .orElseThrow(() -> new ResourceNotFoundException("Admin user not found."));
        return mapper.toAuthResponse(user);
    }

    @Override
    @Transactional(readOnly = true)
    public List<AdminUserResponse> listAdmins() {
        return adminUserRepository.findAllByOrderByCreatedAtAsc()
            .stream()
            .map(mapper::toAdminResponse)
            .toList();
    }

    @Override
    @Transactional
    public AdminUserResponse createAdmin(AdminCreateRequest request, String actingAdminEmail) {
        String cleanEmail = request.email().trim().toLowerCase(Locale.ROOT);
        if (adminUserRepository.existsByEmailIgnoreCase(cleanEmail)) {
            throw new ConflictException("admin-already-exists", "An admin account with this email already exists.");
        }

        AdminUser actor = adminUserRepository.findByEmailIgnoreCase(actingAdminEmail)
            .orElseThrow(() -> new ResourceNotFoundException("Acting admin account not found."));

        AdminUser newAdmin = new AdminUser();
        newAdmin.setEmail(cleanEmail);
        newAdmin.setDisplayName(request.displayName() != null ? request.displayName().trim() : "");
        newAdmin.setPasswordHash(passwordEncoder.encode(request.password()));
        newAdmin.setRole(request.role() != null ? request.role() : AdminRole.ADMIN);
        newAdmin.setEnabled(true);
        newAdmin.setAddedBy(actor);

        return mapper.toAdminResponse(adminUserRepository.save(newAdmin));
    }

    @Override
    @Transactional
    public void revokeAdmin(Long adminId, String actingAdminEmail) {
        AdminUser target = adminUserRepository.findById(adminId)
            .orElseThrow(() -> new ResourceNotFoundException("Admin user not found."));

        if (target.getEmail().equalsIgnoreCase(actingAdminEmail)) {
            throw new ForbiddenOperationException(
                "cannot-revoke-self",
                "Primary administrator cannot revoke their own account."
            );
        }
        if (target.getRole() == AdminRole.PRIMARY_ADMIN) {
            throw new ForbiddenOperationException(
                "cannot-revoke-primary-admin",
                "Primary administrator accounts cannot be deleted."
            );
        }

        adminUserRepository.delete(target);
    }
}
