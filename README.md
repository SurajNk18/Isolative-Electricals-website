# Isolative Electricals Website

Full-stack corporate web application for **Isolative Electricals Private Limited** using:
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router (`frontend/src/`)
- **Backend:** Java 21, Spring Boot, Spring Security (BCrypt + JWT), Spring Data JPA, Flyway, OpenPDF, JavaMail (`backend/`)
- **Database:** MySQL 8.0 (`isolative_electricals`)

---

## Prerequisites
- **Node.js** (v20+ / v24) & **npm**
- **Java JDK 21**
- **MySQL 8.0**

---

## 1. Run Backend (Spring Boot + MySQL)

1. Configure environment variables (see `backend/.env.example`):
   - `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`
   - `ADMIN_BOOTSTRAP_EMAIL`, `ADMIN_BOOTSTRAP_PASSWORD` (required on first boot to seed primary admin)
   - `JWT_SECRET` (required in `prod` profile; min 32 bytes)
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `NOTIFICATION_RECIPIENT_EMAIL`
   - `TURNSTILE_ENABLED`, `TURNSTILE_SECRET_KEY` (optional in `dev` profile)

2. Run backend tests:
   ```powershell
   cd backend
   .\mvnw.cmd test
   ```

3. Start the Spring Boot server (port `8080`):
   ```powershell
   cd backend
   .\mvnw.cmd spring-boot:run
   ```

---

## 2. Run Frontend (React + Vite)

1. From the repository root, install dependencies:
   ```powershell
   cd frontend
   npm ci
   ```

2. Configure `.env.local` from `.env.example` if needed (Vite automatically proxies `/api/*` to `http://localhost:8080` in local dev).

3. Run the development server (port `3000`):
   ```powershell
   npm run dev
   ```

4. Build and type-check:
   ```powershell
   npm run lint
   npm test
   npm run build
   ```

Run frontend commands inside `frontend/`. If you have an existing local Vite
environment file, move it to `frontend/.env.local`. Keep backend secrets separate.
The production build writes to `frontend/dist/`. When deploying from Git,
set the frontend root to `frontend` and the output directory to `dist`.

REST requests live in `frontend/src/services/`. Toast events and their display
component live in `frontend/src/notifications/`.

## Following up on an enquiry

In Admin → Enquiries, open **View**, record the agreed next action and choose a callback date. Select **Save follow-up**. A date alone is enough. The note is visible to signed-in admins and stays out of customer replies, PDFs and CSV files. Keep passwords and sensitive personal information out of notes.

Use **Follow-ups due today or overdue** to prepare the call list. Dates use India time. The filter works with the existing status and search filters. Refresh for changes from other staff. After calling, update the note and move the date or clear it and save. Closing a case removes the date and retains its note. Reopening requires scheduling a new date. This is a manual queue with no outbound reminders.

Deploy the backend first. Flyway V3 adds two nullable fields and a revision counter to service_enquiries. Existing rows begin with no follow-up. Back up the database before upgrading. The admin-only PATCH endpoint at /api/v1/admin/enquiries/{enquiryId}/follow-up accepts followUpOn (ISO date or null), internalNote (up to 1000 characters) and followUpRevision from the last read. On a 409 conflict, copy any unsaved text, refresh, and reconcile changes before saving.

## Service operations

[Operator guide, deployment and backup](backend/OPERATIONS.md) covers the workflow added in migration V4. Run the frontend and backend from the same branch. Review the backup instructions before starting the upgraded backend on an existing database.

## Publishing website changes

Sign in to Admin and choose **Edit website**. Use **Section** to edit company details, jobs, services, photos, page copy, navigation, projects, clients and search metadata. Add or remove entries and reorder them before choosing **Publish changes**. This publishes all edits together. Drafts live only in the open editor. If another admin publishes first, copy your unsaved changes and reopen the editor to reconcile them.

Use distinct service titles and job positions. Add an image description when uploading a service photo. Use **Footer services** to choose which links to promote separately. Changing a job title or removing an opening stops applications under its previous title. Previously received applications keep their original position and reference.

Open visitor tabs check for changes every five seconds and on return to the tab. Build from a full checkout of both folders. The frontend bundles the default content in backend/src/main/resources/site.json for initial display and offline fallback. Keep the backend running to see published edits and accept submissions. See [operations](backend/OPERATIONS.md) for V5 and SMTP setup.
