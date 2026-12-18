ALTER TABLE service_enquiries ADD COLUMN follow_up_on DATE;
ALTER TABLE service_enquiries ADD COLUMN internal_note VARCHAR(1000);
ALTER TABLE service_enquiries ADD COLUMN follow_up_revision BIGINT DEFAULT 0 NOT NULL;
