package com.isolative.backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name = "service_enquiries")
public class ServiceEnquiry {

    @Column(name = "follow_up_on")
    private LocalDate followUpOn;

    @Column(name = "internal_note", length = 1000)
    private String internalNote;

    @Column(name = "follow_up_revision", nullable = false)
    private long followUpRevision;

    public LocalDate getFollowUpOn() { return followUpOn; }
    public String getInternalNote() { return internalNote; }
    public long getFollowUpRevision() { return followUpRevision; }

    public void recordFollowUp(LocalDate date, String note) {
        followUpOn = date;
        internalNote = note;
        followUpRevision++;
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "enquiry_id", nullable = false, unique = true, length = 64, updatable = false)
    private String enquiryId;

    @Column(name = "customer_name", nullable = false, length = 120, updatable = false)
    private String customerName;

    @Column(name = "company_name", nullable = false, length = 150, updatable = false)
    private String companyName = "";

    @Column(name = "email", nullable = false, length = 160, updatable = false)
    private String email;

    @Column(name = "phone", nullable = false, length = 30, updatable = false)
    private String phone;

    @Column(name = "service_required", nullable = false, length = 200, updatable = false)
    private String serviceRequired;

    @Column(name = "message", nullable = false, columnDefinition = "TEXT", updatable = false)
    private String message;

    @Column(name = "dedup_hash", nullable = false, length = 64, updatable = false)
    private String dedupHash;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 20)
    private EnquiryStatus status = EnquiryStatus.NEW;

    @Column(name = "submitted_at", nullable = false, updatable = false)
    private Instant submittedAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    void onCreate() {
        Instant now = Instant.now();
        if (this.submittedAt == null) {
            this.submittedAt = now;
        }
        this.updatedAt = now;
        if (this.status == null) {
            this.status = EnquiryStatus.NEW;
        }
        if (this.companyName == null) {
            this.companyName = "";
        }
    }

    @PreUpdate
    void onUpdate() {
        this.updatedAt = Instant.now();
    }

    public Long getId() {
        return id;
    }

    public String getEnquiryId() {
        return enquiryId;
    }

    public void setEnquiryId(String enquiryId) {
        this.enquiryId = enquiryId;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName != null ? companyName : "";
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getServiceRequired() {
        return serviceRequired;
    }

    public void setServiceRequired(String serviceRequired) {
        this.serviceRequired = serviceRequired;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getDedupHash() {
        return dedupHash;
    }

    public void setDedupHash(String dedupHash) {
        this.dedupHash = dedupHash;
    }

    public EnquiryStatus getStatus() {
        return status;
    }

    public void setStatus(EnquiryStatus status) {
        this.status = status;
    }

    public Instant getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(Instant submittedAt) {
        this.submittedAt = submittedAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }
}
