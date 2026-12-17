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
