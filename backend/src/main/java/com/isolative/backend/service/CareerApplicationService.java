package com.isolative.backend.service;

import com.isolative.backend.dto.CareerApplicationRequest;
import com.isolative.backend.dto.CareerApplicationResponse;
import com.isolative.backend.entity.CareerApplicationStatus;
import java.util.List;

public interface CareerApplicationService {

    CareerApplicationResponse submitApplication(CareerApplicationRequest request);

    List<CareerApplicationResponse> searchApplications(String query, CareerApplicationStatus status);

    CareerApplicationResponse updateStatus(String applicationId, CareerApplicationStatus status);

    void deleteApplication(String applicationId);
}
