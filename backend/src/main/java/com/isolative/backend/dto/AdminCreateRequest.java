package com.isolative.backend.dto;

import com.isolative.backend.entity.AdminRole;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record AdminCreateRequest(
    @NotBlank(message = "Email address is required.")
    @Size(min = 5, max = 160, message = "Email address must be between 5 and 160 characters.")
    @Pattern(regexp = "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", message = "Please provide a valid email address.")
    String email,

    @Size(max = 120, message = "Display name must not exceed 120 characters.")
    String displayName,

    @NotBlank(message = "Initial password is required.")
    @Size(min = 8, max = 128, message = "Password must be between 8 and 128 characters.")
    String password,

    AdminRole role
) {
}
