package com.isolative.backend.mapper;

import com.isolative.backend.dto.CareerApplicationResponse;
import com.isolative.backend.entity.CareerApplication;
import org.springframework.stereotype.Component;

@Component
public class CareerApplicationMapper {

    public CareerApplicationResponse toResponse(CareerApplication entity) {
        return new CareerApplicationResponse(
            entity.getApplicationId(),
            entity.getPosition(),
            entity.getApplicantName(),
            entity.getEmail(),
            entity.getPhone(),
            entity.getQualificationSummary(),
            entity.getStatus(),
            entity.getSubmittedAt()
        );
    }
}
