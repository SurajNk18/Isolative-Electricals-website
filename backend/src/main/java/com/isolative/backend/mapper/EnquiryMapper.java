package com.isolative.backend.mapper;

import com.isolative.backend.dto.EnquiryResponse;
import com.isolative.backend.entity.ServiceEnquiry;
import org.springframework.stereotype.Component;

@Component
public class EnquiryMapper {

    public EnquiryResponse toResponse(ServiceEnquiry entity, String emailDeliveryStatus) {
        return new EnquiryResponse(
            entity.getEnquiryId(),
            entity.getCustomerName(),
            entity.getCompanyName(),
            entity.getEmail(),
            entity.getPhone(),
            entity.getServiceRequired(),
            entity.getMessage(),
            entity.getSubmittedAt(),
            entity.getDedupHash(),
            entity.getStatus(),
            entity.getFollowUpOn(),
            entity.getInternalNote(),
            entity.getFollowUpRevision(),
            emailDeliveryStatus
        );
    }
}
