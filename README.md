# Isolative Electricals

The public website and enquiry dashboard use React, React Router, Tailwind and Vite.
Business content lives in src/data/companyData.ts. Keep imported media in src/assets
and files addressed by public URL in public/assets.

## Local verification

Use Node 22.13+ and Bun 1.4.5. Run from the repository root.

```sh
bun install --frozen-lockfile
bun run lint
bun run test
bun run build
npm ci --prefix functions
npm run build --prefix functions
node --test functions/notification.test.cjs
bun run preview
```

Use `bun run dev` for local development. Serve the production dist directory with
a history fallback to index.html. Preview is for local checks only.

## Integrations

The checked-in Firebase client config selects a named database. Use a separate
test project before submitting sample data. Verify the database ID, Google sign-in
domains and Firestore rules before release. Never place credentials in VITE_ variables.

The contact form writes to Firestore. Review the notification configuration before
deploying. A successful database write does not establish email delivery.
Use a test mailbox to verify one notification and one PDF per accepted request.
Do not deploy Firebase resources or submit live enquiries during local checks.

Both builds read functions/src/notification.json. The default apps-script provider
retains Turnstile verification in Apps Script and skips SMTP in the Firestore worker.
Configure TURNSTILE_SECRET_KEY and ALLOWED_HOSTNAMES in Script Properties.
See .env.example for public browser settings. Empty values use existing defaults.
Rebuild and coordinate both releases together. Older deployed versions can still
send duplicate messages. Do not switch to firebase until the server submission
endpoint verifies CAPTCHA before persistence and SMTP_USER and SMTP_PASS are
configured in Firebase Secret Manager. Direct writes remain a launch blocker.
Careers opens email to HR unless a recruitment form URL has been configured.
