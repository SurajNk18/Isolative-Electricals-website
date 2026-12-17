package com.isolative.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record EnquiryCreateRequest(
    @NotBlank(message = "Name must be between 2 and 120 characters.")
    @Size(min = 2, max = 120, message = "Name must be between 2 and 120 characters.")
    String customerName,

    @Size(max = 150, message = "Company name must not exceed 150 characters.")
    String companyName,

    @NotBlank(message = "Please provide a valid business or personal email address.")
    @Size(min = 5, max = 160, message = "Please provide a valid business or personal email address.")
    @Pattern(regexp = "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", message = "Please provide a valid business or personal email address.")
    String email,

    @NotBlank(message = "Please provide a valid phone number (7-30 characters).")
    @Size(min = 7, max = 30, message = "Please provide a valid phone number (7-30 characters).")
    String phone,

    @NotBlank(message = "Please select a valid service required.")
    @Size(min = 2, max = 200, message = "Please select a valid service required.")
    String serviceRequired,

    @NotBlank(message = "Message must be between 3 and 3000 characters.")
    @Size(min = 3, max = 3000, message = "Message must be between 3 and 3000 characters.")
    String message,

    @Size(max = 4096, message = "Verification token is too long.")
    String captchaToken,

    @Size(max = 255, message = "Invalid submission payload.")
    String hp
) {
}
