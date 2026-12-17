package com.isolative.backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.PostLoad;
import jakarta.persistence.PostPersist;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;
import java.time.Instant;
import org.springframework.data.domain.Persistable;

@Entity
@Table(name = "enquiry_locks")
public class EnquiryLock implements Persistable<String> {

    @Id
    @Column(name = "dedup_hash", nullable = false, length = 64, updatable = false)
    private String dedupHash;

    @Column(name = "enquiry_id", nullable = false, unique = true, length = 64, updatable = false)
    private String enquiryId;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Transient
    private boolean isNew = true;

    public EnquiryLock() {
    }

    public EnquiryLock(String dedupHash, String enquiryId, Instant createdAt) {
        this.dedupHash = dedupHash;
        this.enquiryId = enquiryId;
        this.createdAt = createdAt;
    }

    @PrePersist
    void onCreate() {
        if (this.createdAt == null) {
            this.createdAt = Instant.now();
        }
    }

    @PostPersist
    @PostLoad
    void markNotNew() {
        this.isNew = false;
    }

    @Override
    public String getId() {
        return dedupHash;
    }

    @Override
    public boolean isNew() {
        return isNew;
    }

    public String getDedupHash() {
        return dedupHash;
    }

    public String getEnquiryId() {
        return enquiryId;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
