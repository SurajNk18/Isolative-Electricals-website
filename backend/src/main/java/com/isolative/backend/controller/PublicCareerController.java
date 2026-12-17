package com.isolative.backend.controller;

import com.isolative.backend.dto.CareerApplicationRequest;
import com.isolative.backend.dto.CareerApplicationResponse;
import com.isolative.backend.service.CareerApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/careers/applications")
public class PublicCareerController {

    private final CareerApplicationService careerApplicationService;

    public PublicCareerController(CareerApplicationService careerApplicationService) {
        this.careerApplicationService = careerApplicationService;
    }

    @PostMapping
    public ResponseEntity<CareerApplicationResponse> submitApplication(
        @Valid @RequestBody CareerApplicationRequest request
    ) {
        CareerApplicationResponse response = careerApplicationService.submitApplication(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
