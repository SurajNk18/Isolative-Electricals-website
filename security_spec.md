# Security Specification — Isolative Electricals Service Enquiry System

## 1. Data Invariants
1. **PII Isolation**: Customer enquiries (`/enquiries/{enquiryId}`) contain PII (`customerName`, `email`, `phone`, `companyName`, `message`). Public visitors may ONLY `create` new enquiries; `get`, `list`, `update`, and `delete` are strictly restricted to verified Admins (`isAdmin()`).
2. **Atomic Deduplication**: Every enquiry `create` MUST be accompanied in the same write batch by a fresh `/enquiryLocks/{dedupHash}` document whose `enquiryId` matches the new enquiry (`getAfter()` cross-check in both directions). Reusing an existing lock or updating a lock is forbidden.
3. **Immutable Customer Fields**: After creation, customer-supplied fields (`enquiryId`, `customerName`, `companyName`, `email`, `phone`, `serviceRequired`, `message`, `submittedAt`, `dedupHash`) can NEVER be altered, even by admins. Admins may only update `status` (`new` | `in-review` | `quoted` | `closed`).
4. **Authoritative Server Timestamps**: `submittedAt` on `/enquiries`, `createdAt` on `/enquiryLocks`, and `addedAt` on `/admins` MUST equal `request.time`.
5. **Email Verification Enforcement**: Admin checks mandate `request.auth.token.email_verified == true`. Unverified tokens matching the admin email are rejected.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Unauthenticated List Scrape**: Unauthenticated `list` on `/enquiries` -> Denied.
2. **Non-Admin Signed-In Read**: Authenticated non-admin `get` or `list` on `/enquiries` -> Denied.
3. **Unverified Admin Email Spoof**: Signed-in user with `email: "rajeshwarigauri733@gmail.com"` and `email_verified: false` attempting `list` on `/enquiries` -> Denied.
4. **Ghost Field / Shadow Write**: Public `create` on `/enquiries/IEPL-20261125-AAAAAA` including extra field `isAdminApproved: true` -> Denied (`hasOnly` guard).
5. **Pre-Completed Status Injection**: Public `create` on `/enquiries` with `status: "quoted"` instead of `"new"` -> Denied.
6. **Client Timestamp Forgery**: Public `create` on `/enquiries` with `submittedAt` backdated to `2020-01-01` (`!= request.time`) -> Denied.
7. **Orphaned Enquiry Without Lock**: Public `create` on `/enquiries/IEPL-20261125-BBBBBB` without creating `/enquiryLocks/{dedupHash}` in the same batch -> Denied (`getAfter` fails).
8. **Lock Reuse / Duplicate Bypass**: Public `create` on `/enquiries/IEPL-20261125-CCCCCC` pointing `dedupHash` to an already-existing `/enquiryLocks/{existingHash}` -> Denied (`getAfter` sees old `enquiryId != 'IEPL-20261125-CCCCCC'`).
9. **ID Poisoning**: Public `create` on `/enquiries/invalid$id..slash` or 200-char ID -> Denied (`isValidId` guard).
10. **Denial-of-Wallet Oversized Payload**: Public `create` on `/enquiries` with `message` > 3000 chars -> Denied.
11. **Customer Data Tampering by Admin**: Admin `update` on `/enquiries/{id}` modifying `phone` or `email` alongside `status` -> Denied (`affectedKeys().hasOnly(['status'])` and immutability checks).
12. **Self-Admin Privilege Escalation**: Signed-in non-admin user attempting `create` on `/admins/{theirUid}` -> Denied (`isBootstrappedAdmin()` required).
