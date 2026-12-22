CREATE TABLE site_publication (
    singleton_id INT PRIMARY KEY,
    revision BIGINT NOT NULL,
    document LONGTEXT,
    published_by VARCHAR(254),
    published_at TIMESTAMP(3)
);
INSERT INTO site_publication(singleton_id,revision) VALUES (1,0);

CREATE TABLE site_image (
    image_id VARCHAR(36) PRIMARY KEY,
    pixels MEDIUMBLOB NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE visitor_receipt (
    reference_id VARCHAR(64) PRIMARY KEY,
    kind VARCHAR(12) NOT NULL,
    delivery_state VARCHAR(12) NOT NULL,
    attempts INT NOT NULL DEFAULT 0,
    next_attempt TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    INDEX idx_receipt_queue(delivery_state, next_attempt)
);
