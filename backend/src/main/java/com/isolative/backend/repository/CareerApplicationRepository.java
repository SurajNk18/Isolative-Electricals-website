package com.isolative.backend.repository;

import com.isolative.backend.entity.CareerApplication;
import com.isolative.backend.entity.CareerApplicationStatus;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface CareerApplicationRepository
    extends JpaRepository<CareerApplication, Long>, JpaSpecificationExecutor<CareerApplication> {

    Optional<CareerApplication> findByApplicationId(String applicationId);

    long countByStatus(CareerApplicationStatus status);
}
