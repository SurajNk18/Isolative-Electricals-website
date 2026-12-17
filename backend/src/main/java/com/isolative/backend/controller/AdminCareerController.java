package com.isolative.backend.controller;

import com.isolative.backend.dto.CareerApplicationResponse;
import com.isolative.backend.dto.CareerApplicationStatusUpdateRequest;
import com.isolative.backend.entity.CareerApplicationStatus;
import com.isolative.backend.service.CareerApplicationService;
import jakarta.validation.Valid;
import java.util.List;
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
@RequestMapping("/api/v1/admin/careers/applications")
@PreAuthorize("hasAnyRole('ADMIN', 'PRIMARY_ADMIN')")
public class AdminCareerController {

    private final CareerApplicationService careerApplicationService;

    public AdminCareerController(CareerApplicationService careerApplicationService) {
        this.careerApplicationService = careerApplicationService;
    }

    @GetMapping
    public ResponseEntity<List<CareerApplicationResponse>> listApplications(
        @RequestParam(name = "q", required = false) String query,
        @RequestParam(name = "status", required = false) String statusRaw
    ) {
        CareerApplicationStatus status = (statusRaw != null && !statusRaw.isBlank() && !"all".equalsIgnoreCase(statusRaw))
            ? CareerApplicationStatus.fromValue(statusRaw)
            : null;
        return ResponseEntity.ok(careerApplicationService.searchApplications(query, status));
    }

    @PatchMapping("/{applicationId}/status")
    public ResponseEntity<CareerApplicationResponse> updateStatus(
        @PathVariable String applicationId,
        @Valid @RequestBody CareerApplicationStatusUpdateRequest request
    ) {
        return ResponseEntity.ok(careerApplicationService.updateStatus(applicationId, request.status()));
    }

    @DeleteMapping("/{applicationId}")
    public ResponseEntity<Void> deleteApplication(@PathVariable String applicationId) {
        careerApplicationService.deleteApplication(applicationId);
        return ResponseEntity.noContent().build();
    }
}
