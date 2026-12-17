package com.isolative.backend.controller;

import com.isolative.backend.dto.EnquiryCreateRequest;
import com.isolative.backend.dto.EnquirySubmitResponse;
import com.isolative.backend.service.ServiceEnquiryService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/enquiries")
public class PublicEnquiryController {

    private final ServiceEnquiryService enquiryService;

    public PublicEnquiryController(ServiceEnquiryService enquiryService) {
        this.enquiryService = enquiryService;
    }

    @PostMapping
    public ResponseEntity<EnquirySubmitResponse> submitEnquiry(
        @Valid @RequestBody EnquiryCreateRequest request
    ) {
        EnquirySubmitResponse response = enquiryService.submitEnquiry(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
