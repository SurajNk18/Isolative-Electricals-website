package com.isolative.backend.notification;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmailNotificationLogRepository extends JpaRepository<EmailNotificationLog, Long> {

    Optional<EmailNotificationLog> findByEnquiryId(String enquiryId);

    Optional<EmailNotificationLog> findByDedupHash(String dedupHash);

    List<EmailNotificationLog> findByEnquiryIdIn(List<String> enquiryIds);

    void deleteByEnquiryId(String enquiryId);
}
