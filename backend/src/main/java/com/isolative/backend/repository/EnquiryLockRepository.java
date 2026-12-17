package com.isolative.backend.repository;

import com.isolative.backend.entity.EnquiryLock;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EnquiryLockRepository extends JpaRepository<EnquiryLock, String> {
}
