# Service operations

## From enquiry to payment

1. Open Admin → Enquiries. Use Customer history to find earlier work with the same email and phone. The list normalizes email case and phone punctuation. Shared contact details count as one customer, and changed contact details count separately. Confirm the customer's identity before referring to earlier work.
2. Select View and record the proposed scope, terms, inclusive INR total and validity date. Choose Issue quotation. A new quotation supersedes an earlier one awaiting a decision. Expand any version in Service history to print or save a PDF. Share it separately. Recording a quote does not deliver it.
3. Record a customer decision with a PO number, email confirmation or reason for declining. Only the latest valid quote can be accepted. A declined enquiry closes and can receive a revised quotation. Old enquiries closed without a quote can be reopened with the original status control.
4. Assign an engineer by name and select the visit date. Include the time, site and access arrangements in the instructions. Repeating Schedule visit records a new assignment. Check availability with the engineer. There is no shared availability calendar or automatic conflict check.
5. Record the actual work and findings on or after the scheduled day. The service report is printable. A primary admin may cancel an accepted or scheduled job with a reason before completion.
6. A primary admin records invoice terms and a due date. The invoice uses the agreed total and original scope. It is an internal billing record. Use the business's accounting process for compliant tax invoices, adjustments and refunds.
7. After independently confirming each receipt, the primary admin records its unique reference and amount. The balance falls with partial receipts and zero balance closes the enquiry. References must be unique within that enquiry. No money is transferred by this app.

Each entry includes the signed-in operator and time. There is no edit or delete operation for recorded work. Review the confirmation before saving. Never enter card data, passwords or private notes into fields printed on customer documents. An enquiry with activity cannot be deleted or manually advanced using the old status control. Use Service stage for its detailed status. The legacy status stays Quoted during active work.

The top figures cover all enquiries. Service stage can isolate scheduled visits, unpaid invoices, overdue payments or other recorded stages. The history and totals are computed in the dashboard, suitable for small data volumes. Actors and financial details are visible to both admin roles. Activity records cover service actions only. They do not audit logins, user management or edits to follow-up notes.

## Backup before deploying

Stop new writes and schema changes during the upgrade. Use the MySQL 8.4 client tools and Node 22+ from the repository root. Choose a private encrypted folder outside Git. In PowerShell, replace the example destination with your own.

~~~powershell
$env:MYSQLDUMP_PATH = "C:\Program Files\MySQL\MySQL Server 8.4\bin\mysqldump.exe"
node .\backend\scripts\backup.mjs "E:\PrivateBackups\Isolative"
~~~

Enter the database password when prompted. This uses isolative_user at 127.0.0.1 and the isolative_electricals schema. Override BACKUP_USER or BACKUP_DATABASE when needed. For a nightly Task Scheduler job set MYSQL_OPTIONS_FILE to an absolute path outside the checkout containing a MySQL client option file with a restricted backup account. Restrict permissions to the task owner. Never put secrets in task arguments. Check exit code and keep the SQL and matching SHA-256 file together. The script does not encrypt files itself. Never use .partial files.

Use encrypted off-device copies, review backups daily and rehearse recovery monthly. Database dumps contain customer details and password hashes. Keep deployment secrets in a separate private store. This dumps one schema, excluding server accounts, grants and external configuration.

## Rehearse recovery in a fresh database

Check the file first in PowerShell, replacing the path.

~~~powershell
$file = 'E:\PrivateBackups\Isolative\YOUR-DUMP.sql'
if ((Get-FileHash $file -Algorithm SHA256).Hash -ne (Get-Content "$file.sha256" -Raw).Trim()) { throw 'Checksum mismatch' }
& "C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe" -u root -p
~~~

In the MySQL client create a new, unused database and use forward slashes in the source path. Stop if database creation fails. Never source a dump into a populated schema.

~~~sql
CREATE DATABASE isolative_restore_check CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE isolative_restore_check;
SOURCE E:/PrivateBackups/Isolative/YOUR-DUMP.sql
SELECT COUNT(*) FROM service_enquiries;
SELECT version, success FROM flyway_schema_history;
~~~

For V4 or later also check service_activity counts and invoice balances. Validate a restored test deployment with mail disabled and credentials restricted to the restored schema. For rollback, stop writes and switch both application versions and database together. Reconcile any changes since the backup before accepting writes.

## Release checklist

- Run the tests with Java 21 and the Maven wrapper in backend. Run npm ci, npm test, npm run lint, npm run build and npm run test:browser in frontend with Chromium available.
- Start the updated backend before loading the new dashboard. Flyway V4 creates service_activity. Existing enquiries begin without activity. It does not fabricate prior quotes. Verify migrations on a staging copy with your MySQL version.
- Use SPRING_PROFILES_ACTIVE=prod in the hosting environment. Set DB_URL, DB_USERNAME and DB_PASSWORD for a dedicated database account. Keep MySQL private and verify TLS for remote connections. Supply a fresh random JWT_SECRET of at least 32 bytes, ADMIN_BOOTSTRAP_EMAIL and ADMIN_BOOTSTRAP_PASSWORD. Disable bootstrap creation after provisioning by setting an empty bootstrap password. Existing accounts keep their passwords.
- Configure exact HTTPS CORS_ALLOWED_ORIGINS without trailing slashes, TURNSTILE_SECRET_KEY, TURNSTILE_ALLOWED_HOSTNAMES and the matching frontend public key. Use HTTPS with a same-origin /api reverse proxy. Preserve the browser Origin and X-Requested-With headers. Production admin and authentication writes require X-Requested-With set to XMLHttpRequest. The frontend supplies it. Check secure cookies and rejected cross-origin requests on staging. Keep administrative responses out of shared caches.
- Set NOTIFICATION_RECIPIENT_EMAIL and SMTP settings for existing submission notices. Set WORKFLOW_ALERT_EMAIL to one verified internal mailbox to enable additional staff notifications after each committed workflow action. Leave it empty to disable these extra alerts. Use a controlled test mailbox first. The activity entry shows OFF, PENDING, SENT or FAILED. SENT means SMTP accepted the message. Failed alerts do not undo saved work. There is no automatic retry. After a timeout refresh the history before retrying any action.
- Confirm local admin login after a clean restart without temporary PowerShell overrides. Verify the public domain, Turnstile, real mail delivery, access roles and the retention policy before launch. Review frontend/FRONTEND_RELEASE.md.

## V5 website publishing and email confirmations

1. Back up MySQL including binary columns. Deploy the matching backend first. Flyway creates site_publication, site_image and visitor_receipt. The first publication saves a complete copy of the default content. Future changes to the shape of site.json require a migration for existing documents. Keep both applications on the same release.
2. Keep SMTP_USER, SMTP_PASS and NOTIFICATION_RECIPIENT_EMAIL in the server environment or local untracked backend/.env. Use an authorized sender and provider credentials. Configure SMTP_HOST and SMTP_PORT. For implicit TLS on 465 set SMTP_SSL_ENABLE=true and SMTP_STARTTLS_ENABLE=false. For STARTTLS on 587 reverse those flags. In development set NOTIFICATION_ENABLED=true to test with a test inbox. Disabled notifications skip queue creation. Production enables notifications. Keep Turnstile configured for both forms.
3. Build the frontend with the sibling backend folder available. Proxy /api to Spring before the SPA fallback. Avoid caching /api/v1/site at the proxy. Allow uploads of 3 MB plus transport overhead. Images are public once uploaded, including before publication. Upload only approved public JPEG or PNG images up to 3,000,000 bytes and 4096 pixels per side. Removing a photo detaches it from the page. Unlinked images remain in MySQL. Include them in backups.
4. On staging, publish a test service and job. Check an already-open public tab. Submit a quotation request and an application to inboxes you control. Compare both references against Admin and verify the position in the application email. Check the internal notification separately. Remove the test listings and publish again. Browser titles update live. Static previews for crawlers without JavaScript require updates to the frontend build metadata.

Each accepted submission queues its own confirmation in the database transaction. The worker checks every five seconds and retries delivery failures after one, two and three minutes. Deleting the submission before processing cancels its pending receipt. SMTP acceptance does not guarantee inbox delivery. A crash after acceptance can cause repeat delivery. Monitor the queue with

```sql
SELECT reference_id, kind, delivery_state, attempts, next_attempt
FROM visitor_receipt
WHERE delivery_state IN ('PENDING', 'SENDING', 'FAILED')
ORDER BY next_attempt;
```

Check provider logs for the reference before retrying a failed receipt. Resolve the SMTP issue and confirm the submission still exists. Replace the placeholder with the single affected reference.

```sql
UPDATE visitor_receipt
SET delivery_state='PENDING', attempts=0, next_attempt=CURRENT_TIMESTAMP(3)
WHERE reference_id='REPLACE_WITH_REFERENCE' AND delivery_state='FAILED';
```
