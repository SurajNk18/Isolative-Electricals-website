package com.isolative.backend.service;

import com.isolative.backend.dto.EnquiryCreateRequest;
import com.isolative.backend.dto.EnquiryResponse;
import com.isolative.backend.dto.FollowUpRequest;
import com.isolative.backend.dto.EnquiryStatsResponse;
import com.isolative.backend.dto.EnquirySubmitResponse;
import com.isolative.backend.entity.EnquiryStatus;
import java.time.LocalDate;
import java.util.List;

public interface ServiceEnquiryService {

    EnquirySubmitResponse submitEnquiry(EnquiryCreateRequest request);

    List<EnquiryResponse> searchEnquiries(
        String query,
        EnquiryStatus status,
        String serviceRequired,
        LocalDate fromDate,
        LocalDate toDate
    );

    EnquiryStatsResponse getStats();

    List<String> getDistinctServices();

    EnquiryResponse updateStatus(String enquiryId, EnquiryStatus status);

    EnquiryResponse saveFollowUp(String enquiryId, FollowUpRequest request);

    void deleteEnquiry(String enquiryId);

    byte[] exportEnquiryPdf(String enquiryId);
}
