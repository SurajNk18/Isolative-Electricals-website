package com.isolative.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AuthLoginRequest(
    @NotBlank(message = "Email address is required.")
    @Email(message = "Please enter a valid email address.")
    @Size(max = 160, message = "Email address must not exceed 160 characters.")
    String email,

    @NotBlank(message = "Password is required.")
    @Size(min = 6, max = 128, message = "Password must be between 6 and 128 characters.")
    String password
) {
}
