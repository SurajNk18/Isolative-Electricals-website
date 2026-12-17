package com.isolative.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CareerApplicationRequest(
    @NotBlank(message = "Position is required.")
    @Size(min = 2, max = 150, message = "Position must be between 2 and 150 characters.")
    String position,

    @NotBlank(message = "Full name is required.")
    @Size(min = 2, max = 120, message = "Full name must be between 2 and 120 characters.")
    String applicantName,

    @NotBlank(message = "Email address is required.")
    @Size(min = 5, max = 160, message = "Please enter a valid email address.")
    @Pattern(regexp = "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", message = "Please enter a valid email address.")
    String email,

    @NotBlank(message = "Phone number is required.")
    @Size(min = 7, max = 30, message = "Please enter a valid phone number.")
    String phone,

    @Size(max = 3000, message = "Qualification summary must not exceed 3000 characters.")
    String qualificationSummary,

    @Size(max = 255, message = "Invalid submission payload.")
    String hp
) {
}
