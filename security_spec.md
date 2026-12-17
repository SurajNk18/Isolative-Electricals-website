
# Security Specification — Isolative Electricals Service Enquiry System (Spring Boot + MySQL)

## 1. Data & Access Invariants
1. **PII Isolation**: Customer enquiries (`service_enquiries`) and career applications (`career_applications`) contain PII (`customer_name`, `email`, `phone`, `company_name`, `message`). Public visitors may ONLY `POST` new submissions; all read, search, update, PDF export, and delete endpoints under `/api/v1/admin/**` require authenticated `ROLE_ADMIN` or `ROLE_PRIMARY_ADMIN` via Spring Security (`HttpOnly` JWT cookie or `Authorization: Bearer`).
2. **Atomic Deduplication**: Every enquiry submission computes a server-side SHA-256 `dedup_hash` over canonical payload fields and a 10-minute time bucket, inserting both `service_enquiries` and `enquiry_locks` inside one `@Transactional` boundary. Duplicate submissions return `409 Conflict`.
3. **Immutable Customer Fields**: Customer-supplied columns on `ServiceEnquiry` and `CareerApplication` are marked `updatable = false` at JPA level and `PATCH /api/v1/admin/enquiries/{enquiryId}/status` accepts only `{ "status": ... }` with `spring.jackson.deserialization.fail-on-unknown-properties=true`.
4. **Authoritative Server IDs, Timestamps & Initial Status**: `enquiryId` (`IEPL-YYYYMMDD-XXXXXX`), `applicationId` (`IEPL-APP-YYYYMMDD-XXXXXX`), `submittedAt`, and initial `status` (`NEW`) are always generated server-side.
5. **Single Authoritative Notification Pipeline**: Only the Spring Boot backend notification module (`EmailNotificationService`) sends HR emails with PDF attachments, guarded by unique `enquiry_id` and `dedup_hash` constraints in `email_notification_logs`.
6. **Admin Provisioning Isolation**: `/api/v1/admin/users/**` is strictly restricted to `ROLE_PRIMARY_ADMIN`. Passwords are hashed with BCrypt (`strength = 12`).

## 2. Adversarial Security Verification (Verified in `IsolativeBackendIntegrationTest`)
1. Unauthenticated `GET`, `PATCH`, `DELETE` on `/api/v1/admin/**` -> `401 Unauthorized`.
2. Non-primary `ROLE_ADMIN` calling `/api/v1/admin/users/**` -> `403 Forbidden`.
3. Invalid admin password on `/api/v1/auth/login` -> `401 Unauthorized`.
4. Ghost/extra JSON properties (`isAdminApproved: true`) -> `400 Bad Request`.
5. Pre-completed `status` injection on `POST /api/v1/enquiries` -> `400 Bad Request`.
6. Client `submittedAt` forgery on `POST /api/v1/enquiries` -> `400 Bad Request`.
7. Duplicate submission within 10-minute window -> `409 Conflict` (zero duplicate emails).
8. Oversized message (`> 3000` chars) -> `400 Bad Request`.
9. Honeypot (`hp`) populated -> `400 Bad Request`.
10. Admin PII tampering alongside status `PATCH` -> `400 Bad Request`.
11. Revoked admin token reuse -> immediately denied (`401 Unauthorized`).
