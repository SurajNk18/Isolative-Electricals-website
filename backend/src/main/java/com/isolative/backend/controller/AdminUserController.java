package com.isolative.backend.controller;

import com.isolative.backend.dto.AdminCreateRequest;
import com.isolative.backend.dto.AdminUserResponse;
import com.isolative.backend.service.AdminUserService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/admin/users")
@PreAuthorize("hasRole('PRIMARY_ADMIN')")
public class AdminUserController {

    private final AdminUserService adminUserService;

    public AdminUserController(AdminUserService adminUserService) {
        this.adminUserService = adminUserService;
    }

    @GetMapping
    public ResponseEntity<List<AdminUserResponse>> listAdmins() {
        return ResponseEntity.ok(adminUserService.listAdmins());
    }

    @PostMapping
    public ResponseEntity<AdminUserResponse> createAdmin(
        @Valid @RequestBody AdminCreateRequest request,
        Authentication authentication
    ) {
        AdminUserResponse created = adminUserService.createAdmin(request, authentication.getName());
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> revokeAdmin(
        @PathVariable Long id,
        Authentication authentication
    ) {
        adminUserService.revokeAdmin(id, authentication.getName());
        return ResponseEntity.noContent().build();
    }
}
