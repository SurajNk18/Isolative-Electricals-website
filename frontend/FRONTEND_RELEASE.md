# Isolative Electricals frontend release

Run from frontend/ with Node 24. Use npm ci, then npm run dev. Local Vite proxies /api to Spring Boot on localhost port 8080. The browser never connects to MySQL. Keep database, SMTP, admin credentials and Turnstile secrets on the server.

## Repeatable checks

```sh
npm ci
npm run lint
npm test
VITE_SITE_URL=https://example.org npm run build
npx playwright install chromium
npm run test:browser
```

The example origin is for testing only. Set CHROMIUM_PATH to use an existing Chromium executable. The browser suite checks built pages, headings, widths, desktop axe rules and mobile keyboard behavior with API calls intercepted. It does not validate persistence.

For integration testing, point the dev proxy at a disposable backend and use synthetic records. Request a quote from Equipment and confirm the selection, submit a career application, then log in at /admin. Confirm both records, update their statuses, reload, check the CSV and PDF, and sign out. Check that protected data is inaccessible after sign-out. Keep test exports private.

## Before going public

1. Confirm phone numbers, address, project and client permissions, vacancies and privacy wording with the business. Confirm how long applicant and enquiry data is retained.
2. Set VITE_SITE_URL to the actual HTTPS origin without a path and VITE_TURNSTILE_SITE_KEY to the registered public key. Rebuild with npm run build. All VITE_ values are public. A missing site origin skips sitemap generation.
3. Serve dist/ at the domain root. A low-cost option is the existing Spring host with a reverse proxy serving static files and forwarding /api/* to Spring. Leave VITE_API_BASE_URL empty for this setup. For a separate API set its origin, allow the exact frontend origin with credentials and verify cookie and CSRF settings.
4. Serve each route's index.html on direct loads and use 404.html with HTTP 404 for unknown pages. Keep API errors out of HTML fallbacks. Verify /services, /contact, /admin, robots.txt, sitemap.xml and share.jpg. The generated HTML contains route metadata. Page content requires JavaScript.
5. Apply public/_headers on compatible hosts or configure equivalent server headers. Verify HTTPS redirects, secure cookies and no caching of private API responses. Enable HSTS after HTTPS is confirmed. The included CSP only restricts framing, objects and base URLs.
6. Test Turnstile rejection and success, email delivery to a controlled inbox, session expiry and logout on the real domain. Check Firefox and real mobile devices, keyboard and screen reader use. Measure Core Web Vitals on the hosted build. Keep the previous release available for rollback.
