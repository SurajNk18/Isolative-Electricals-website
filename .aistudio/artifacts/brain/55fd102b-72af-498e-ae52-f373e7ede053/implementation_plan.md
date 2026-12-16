# Final Security Review & Implementation Plan: Google Apps Script Email + PDF Notifications

Deliver instant email and PDF notifications to `hr.isolative@gmail.com` via Google Apps Script without Firebase Blaze billing, while explicitly separating **unverified browser-triggered webhook alerts** from **authoritative Cloud Firestore records** and preserving all existing Firebase, Admin Portal, Auth, and Cloud Functions components.

## User Review & Final Security Decisions

> [!WARNING]
> **Critical Security Finding**: Any client-triggered webhook—including a Google Apps Script Web App protected by Cloudflare Turnstile—**cannot cryptographically guarantee that the enquiry was actually written to Cloud Firestore**. Treat Apps Script emails as real-time convenience alerts and always verify the Reference ID (`IEPL-...`) in the Admin Portal before issuing formal quotes.

- **Zero Firebase Blaze Billing**: **Confirmed.** This design operates at `$0` across Cloud Firestore (Spark/Starter free quota), Cloudflare Turnstile (free tier), and Google Apps Script (`100 emails/day` on `@gmail.com`, `1,500/day` on Google Workspace).
- **Actual Form Fields Only**: Only the 8 real fields from the existing form and Firestore schema are used (`Enquiry ID`, `Customer Name`, `Company Name`, `Email Address`, `Phone Number`, `Service Required`, `Message / Requirements`, and `Submission Date & Time`).
- **Locked Recipient**: `hr.isolative@gmail.com` is hardcoded in Apps Script and cannot be altered by callers.

---

## 1. Final Security Review: Specific Answers & Limitations

### 1.1 How a Forged Enquiry Payload Could Reach Apps Script Without a Firestore Write
Because the browser executes the Firestore write and the Apps Script HTTP request as two separate steps:
1. **Browser Session Hijack / Direct Replay**: A user or automated browser opens the public website, completes Cloudflare Turnstile once to obtain a valid single-use verification token, intercepts or pauses the page's JavaScript execution before Firestore commits, and sends a manually crafted payload directly to the public Apps Script Web App URL with that valid token.
2. **Client-Side Tampering**: A malicious visitor can modify JavaScript in browser DevTools to skip or fake the Firestore write entirely and call the Apps Script endpoint with arbitrary names, phone numbers, messages, or a fabricated `IEPL-...` ID.

### 1.2 Can Cloudflare Turnstile Alone Prove That an Enquiry Exists in Firestore?
- **No.** Cloudflare Turnstile only verifies that *a human-like browser session solved a challenge on an allowed domain within the past few minutes*.
- Turnstile has **zero visibility into Cloud Firestore** and cannot prove that `batch.commit()` ran, succeeded, or stored matching field values.

### 1.3 Confirmed Firestore Enquiries vs. Unverified Email Notifications

| Aspect | Confirmed Firestore Enquiry (Admin Portal) | Unverified Email Alert (Apps Script Webhook) |
| :--- | :--- | :--- |
| **Source of Truth** | **Authoritative.** Committed directly to Cloud Firestore via atomic `writeBatch`. | **Convenience Alert.** Triggered by client-side HTTP POST after passing Turnstile. |
| **Tamper Protection** | Enforced by Firestore security rules (`submittedAt == request.time`, `status == 'new'`, atomic dedup lock, strict lengths). | Enforced by Turnstile token check, Apps Script rate limits, validation, and HTML escaping. |
| **Spoof Resistance** | Cannot appear in Admin Portal without passing Firestore rules & atomic lock. | Could be forged by a user who solves Turnstile manually and sends a custom POST without writing to Firestore. |
| **Operational Rule** | Safe for official quotation workflows, record keeping, and CSV exports. | Useful for instant inbox notification & PDF preview; **cross-check Reference ID in Admin Portal** before quoting. |

### 1.4 Safest Possible Solution Without Firebase Blaze Billing
1. **Recommended Zero-Blaze Architecture (Preserves Strict Firestore Rules)**:
   - Keep `firestore.rules` 100% locked down (`isAdmin()` only for reads) and keep all website UI, Auth, Admin Portal, and existing Cloud Functions files intact.
   - Protect the Apps Script Web App with **server-verified Cloudflare Turnstile** (Secret Key stored exclusively in **Apps Script Script Properties**), **multi-tier server rate limiting** (script lock + per-email cooldown + hourly burst cap + daily quota buffer), **duplicate `enquiryId`/`dedupHash` suppression**, **strict schema & HTML/header escaping**, and a **hardcoded recipient (`hr.isolative@gmail.com`)**.
   - **Mandatory Labeling Safeguard**: Both the email subject/banner and the PDF header clearly mark the notification as an **"Automated Website Alert — Verify Reference ID in Admin Portal Before Quoting"** so staff never mistake a spoofed webhook alert for a confirmed database entry.
2. **Optional Upgrade Paths If Zero-Forgery Triggers Are Needed Later**:
   - *Standard GCP Project (Zero-Blaze Alternative)*: If your Firebase project supports custom IAM service accounts (user-owned GCP project), Apps Script can verify and read the authoritative document directly from Firestore REST API (`roles/datastore.viewer`) using credentials in Script Properties instead of trusting browser payloads. *(Note: On AI Studio Starter Tier projects where IAM cannot be edited, this is unavailable without upgrading.)*
   - *Firebase Blaze Plan*: Deploying the already-built Firebase Cloud Function (`onDocumentCreated` trigger) eliminates forged triggers completely because only an actual Firestore database commit invokes it.

---

## 2. User Experience & PDF / Email Design

- **Key User Flow**:
  1. Visitor completes the existing 6 fields (`Name`, `Company`, `Email`, `Phone`, `Service Required`, `Message`) and passes the compact Turnstile check placed neatly above the Submit button.
  2. Firestore saves the enquiry and deduplication lock atomically and displays the confirmed `IEPL-YYYYMMDD-XXXXXX` Reference ID.
  3. The browser dispatches the confirmed payload + single-use Turnstile token asynchronously to Apps Script (`text/plain` + `no-cors`), ensuring Firestore reliability is never affected by email errors or quota limits.
  4. `hr.isolative@gmail.com` receives an HTML email (`New Service Enquiry – Isolative Electricals Pvt. Ltd.`) with `Isolative-Enquiry-<ID>.pdf` attached—both containing **strictly the 8 real fields** and a clear reminder banner to verify the Reference ID in the Admin Portal.

---

## 3. Technical Architecture & Data Strategy

```text
┌────────────────────────────────────────────────────────────────┐
│  Customer Browser (Static SPA)                                 │
│  [Existing 6 Form Fields] + [Public Turnstile Widget]          │
└──────────────┬────────────────────────────────┬────────────────┘
               │ 1. Atomic write (enquiry+lock) │
               ▼                                │
┌──────────────────────────────────┐            │
│  Cloud Firestore (Free Spark)    │            │
│  SOURCE OF TRUTH (Admin Portal)  │            │
└──────────────┬───────────────────┘            │
               │ 2. Confirmed Enquiry ID        │ 3. Single-use token
               ▼                                ▼
┌────────────────────────────────────────────────────────────────┐
│  Non-Blocking Notification Dispatch (CORS text/plain, no-cors) │
└──────────────────────────────┬─────────────────────────────────┘
                               │ 4. HTTPS POST (Zero secrets in client)
                               ▼
┌────────────────────────────────────────────────────────────────┐
│  Google Apps Script Web App ("Execute as: Me")                 │
│  • ScriptLock + Script Properties Secret (TURNSTILE_SECRET_KEY)│
│  • Server-side siteverify check against Cloudflare Turnstile   │
│  • Hourly/Daily/Per-Email Rate Limits + Duplicate ID/Hash Lock │
│  • Strict Schema Validation + HTML & Reply-To Sanitization     │
│  • Branded PDF ("Verify ID in Admin Portal") -> MailApp Send   │
│  • Recipient locked to hr.isolative@gmail.com                  │
└────────────────────────────────────────────────────────────────┘
```

- **Deployment Steps (Once Approved)**:
  1. Create a free Cloudflare Turnstile widget for your preview/live hostnames to get a public **Site Key** and private **Secret Key**.
  2. Deploy the Apps Script project as a Web App (`Execute as: Me`, `Who has access: Anyone`), save `TURNSTILE_SECRET_KEY` inside **Apps Script -> Project Settings -> Script Properties**, and authorize `MailApp`.
  3. Set only the public `VITE_APPS_SCRIPT_WEBHOOK_URL` and public `VITE_TURNSTILE_SITE_KEY` in frontend configuration—zero secrets anywhere in client code.
