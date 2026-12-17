-- ============================================================================
-- Isolative Electricals Private Limited
-- Phase 2: Normalized MySQL 8.0 Schema (Flyway V1)
-- Replaces Firestore collections:
--   /enquiries            -> service_enquiries
--   /enquiryLocks         -> enquiry_locks
--   /admins               -> admin_users
--   /emailNotificationLogs -> email_notification_logs
--   (new persistence)     -> career_applications
-- ============================================================================

CREATE TABLE IF NOT EXISTS service_enquiries (
    id BIGINT NOT NULL AUTO_INCREMENT,
    enquiry_id VARCHAR(64) NOT NULL,
    customer_name VARCHAR(120) NOT NULL,
    company_name VARCHAR(150) NOT NULL DEFAULT '',
    email VARCHAR(160) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    service_required VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    dedup_hash VARCHAR(64) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'NEW',
    submitted_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    PRIMARY KEY (id),
    CONSTRAINT uk_service_enquiries_enquiry_id UNIQUE (enquiry_id),
    CONSTRAINT chk_service_enquiries_status CHECK (status IN ('NEW', 'IN_REVIEW', 'QUOTED', 'CLOSED')),
    CONSTRAINT chk_service_enquiries_message_len CHECK (CHAR_LENGTH(message) BETWEEN 3 AND 3000),
    INDEX idx_service_enquiries_submitted_at (submitted_at),
    INDEX idx_service_enquiries_status (status),
    INDEX idx_service_enquiries_service (service_required),
    INDEX idx_service_enquiries_dedup_hash (dedup_hash)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS enquiry_locks (
    dedup_hash VARCHAR(64) NOT NULL,
    enquiry_id VARCHAR(64) NOT NULL,
    created_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    PRIMARY KEY (dedup_hash),
    CONSTRAINT uk_enquiry_locks_enquiry_id UNIQUE (enquiry_id),
    CONSTRAINT fk_enquiry_locks_enquiry
        FOREIGN KEY (enquiry_id)
        REFERENCES service_enquiries (enquiry_id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admin_users (
    id BIGINT NOT NULL AUTO_INCREMENT,
    email VARCHAR(160) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    display_name VARCHAR(120) NOT NULL DEFAULT '',
    role VARCHAR(30) NOT NULL DEFAULT 'ADMIN',
    enabled BOOLEAN NOT NULL DEFAULT TRUE,
    added_by_id BIGINT NULL,
    created_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    PRIMARY KEY (id),
    CONSTRAINT uk_admin_users_email UNIQUE (email),
    CONSTRAINT chk_admin_users_role CHECK (role IN ('PRIMARY_ADMIN', 'ADMIN')),
    CONSTRAINT fk_admin_users_added_by
        FOREIGN KEY (added_by_id)
        REFERENCES admin_users (id)
        ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS email_notification_logs (
    id BIGINT NOT NULL AUTO_INCREMENT,
    enquiry_id VARCHAR(64) NOT NULL,
    dedup_hash VARCHAR(64) NOT NULL,
    recipient VARCHAR(160) NOT NULL,
    status VARCHAR(20) NOT NULL,
    smtp_message_id VARCHAR(255) NULL,
    error_message VARCHAR(500) NULL,
    attempted_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    sent_at TIMESTAMP(3) NULL,
    failed_at TIMESTAMP(3) NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_email_logs_enquiry_id UNIQUE (enquiry_id),
    CONSTRAINT uk_email_logs_dedup_hash UNIQUE (dedup_hash),
    CONSTRAINT chk_email_logs_status CHECK (status IN ('PROCESSING', 'SENT', 'FAILED')),
    CONSTRAINT fk_email_logs_enquiry
        FOREIGN KEY (enquiry_id)
        REFERENCES service_enquiries (enquiry_id)
        ON DELETE CASCADE,
    INDEX idx_email_logs_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS career_applications (
    id BIGINT NOT NULL AUTO_INCREMENT,
    application_id VARCHAR(64) NOT NULL,
    position VARCHAR(150) NOT NULL,
    applicant_name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    qualification_summary TEXT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'NEW',
    submitted_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updated_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    PRIMARY KEY (id),
    CONSTRAINT uk_career_apps_application_id UNIQUE (application_id),
    CONSTRAINT chk_career_apps_status CHECK (status IN ('NEW', 'REVIEWED', 'SHORTLISTED', 'REJECTED')),
    INDEX idx_career_apps_submitted_at (submitted_at),
    INDEX idx_career_apps_status (status),
    INDEX idx_career_apps_position (position)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
