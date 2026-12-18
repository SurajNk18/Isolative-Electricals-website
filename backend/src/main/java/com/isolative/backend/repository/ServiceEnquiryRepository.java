package com.isolative.backend.repository;

import com.isolative.backend.entity.EnquiryStatus;
import com.isolative.backend.entity.ServiceEnquiry;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.Lock;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;

public interface ServiceEnquiryRepository
    extends JpaRepository<ServiceEnquiry, Long>, JpaSpecificationExecutor<ServiceEnquiry> {

    Optional<ServiceEnquiry> findByEnquiryId(String enquiryId);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<ServiceEnquiry> findForUpdateByEnquiryId(String enquiryId);

    boolean existsByEnquiryId(String enquiryId);

    long countByStatus(EnquiryStatus status);

    @Query("SELECT DISTINCT e.serviceRequired FROM ServiceEnquiry e ORDER BY e.serviceRequired ASC")
    List<String> findDistinctServiceRequired();
}
