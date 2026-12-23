CREATE TABLE service_activity (
    enquiry_id VARCHAR(64) NOT NULL,
    revision INT NOT NULL,
    action_name VARCHAR(20) NOT NULL,
    actor VARCHAR(254) NOT NULL,
    recorded_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    detail VARCHAR(2000) NOT NULL,
    amount DECIMAL(13,2),
    event_date DATE,
    engineer VARCHAR(100),
    mail_state VARCHAR(12) NOT NULL,
    PRIMARY KEY (enquiry_id, revision),
    CONSTRAINT fk_activity_enquiry FOREIGN KEY (enquiry_id) REFERENCES service_enquiries(enquiry_id),
    CONSTRAINT chk_positive_amount CHECK (amount IS NULL OR amount > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
