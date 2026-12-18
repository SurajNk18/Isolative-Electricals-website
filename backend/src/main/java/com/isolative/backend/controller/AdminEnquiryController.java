package com.isolative.backend.controller;

import com.isolative.backend.dto.EnquiryResponse;
import com.isolative.backend.dto.FollowUpRequest;
import com.isolative.backend.dto.EnquiryStatsResponse;
import com.isolative.backend.dto.EnquiryStatusUpdateRequest;
import com.isolative.backend.entity.EnquiryStatus;
import com.isolative.backend.service.ServiceEnquiryService;
import jakarta.validation.Valid;
import java.time.LocalDate;
import java.util.List;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/admin/enquiries")
@PreAuthorize("hasAnyRole('ADMIN', 'PRIMARY_ADMIN')")
public class AdminEnquiryController {

    private final ServiceEnquiryService enquiryService;

    public AdminEnquiryController(ServiceEnquiryService enquiryService) {
        this.enquiryService = enquiryService;
    }

    @GetMapping
    public ResponseEntity<List<EnquiryResponse>> listEnquiries(
        @RequestParam(name = "q", required = false) String query,
        @RequestParam(name = "status", required = false) String statusRaw,
        @RequestParam(name = "service", required = false) String serviceRequired,
        @RequestParam(name = "fromDate", required = false)
        @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fromDate,
        @RequestParam(name = "toDate", required = false)
        @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate toDate
    ) {
        EnquiryStatus status = (statusRaw != null && !statusRaw.isBlank() && !"all".equalsIgnoreCase(statusRaw))
            ? EnquiryStatus.fromValue(statusRaw)
            : null;
        return ResponseEntity.ok(
            enquiryService.searchEnquiries(query, status, serviceRequired, fromDate, toDate)
        );
    }

    @GetMapping("/stats")
    public ResponseEntity<EnquiryStatsResponse> getStats() {
        return ResponseEntity.ok(enquiryService.getStats());
    }

    @GetMapping("/services")
    public ResponseEntity<List<String>> getDistinctServices() {
        return ResponseEntity.ok(enquiryService.getDistinctServices());
    }

    @PatchMapping("/{enquiryId}/status")
    public ResponseEntity<EnquiryResponse> updateStatus(
        @PathVariable String enquiryId,
        @Valid @RequestBody EnquiryStatusUpdateRequest request
    ) {
        return ResponseEntity.ok(enquiryService.updateStatus(enquiryId, request.status()));
    }

    @PatchMapping("/{enquiryId}/follow-up")
    public EnquiryResponse saveFollowUp(
        @PathVariable String enquiryId, @Valid @RequestBody FollowUpRequest request
    ) {
        return enquiryService.saveFollowUp(enquiryId, request);
    }

    @DeleteMapping("/{enquiryId}")
    public ResponseEntity<Void> deleteEnquiry(@PathVariable String enquiryId) {
        enquiryService.deleteEnquiry(enquiryId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping(value = "/{enquiryId}/pdf", produces = MediaType.APPLICATION_PDF_VALUE)
    public ResponseEntity<byte[]> downloadPdf(@PathVariable String enquiryId) {
        byte[] pdfBytes = enquiryService.exportEnquiryPdf(enquiryId);
        String safeFileName = enquiryId.replaceAll("[^a-zA-Z0-9_-]", "");
        return ResponseEntity.ok()
            .header(
                HttpHeaders.CONTENT_DISPOSITION,
                "attachment; filename=\"Isolative-Enquiry-" + safeFileName + ".pdf\""
            )
            .contentType(MediaType.APPLICATION_PDF)
            .body(pdfBytes);
    }
}
