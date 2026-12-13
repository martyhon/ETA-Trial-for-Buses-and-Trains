# HK ETA: Packaging and Static Audit

## Resolved
- Renamed `index(1).html` to `index.html` for GitHub Pages and the PWA start URL.
- Renamed `README(1).md` to `README.md`.
- Converted both uploaded WebP icons into valid 192x192 and 512x512 PNG files.
- Preserved the supplied WebP originals alongside the converted icons.
- Added the favicon and retained the iOS home-screen icon.
- Reworked service-worker caching so the app shell is precached and live ETAs never use stale cached values.
- Scoped service-worker activation cache cleanup to `hk-eta-*`.
- Corrected documentation for subfolder deployment and Capacitor's `www` directory.

## Limits of validation
- Static and local UI tests do not verify the uptime, CORS settings, or correctness of every external transport API.
- Tailwind, Font Awesome and web fonts use external CDNs, so complete cold-start offline rendering is not guaranteed.
- A native APK has not been built; this package is a web PWA ready to host with HTTPS.
- Some externally sourced text is assembled with `innerHTML`; consider sanitization and more robust DOM construction in a security hardening pass.

## Tests run
- Node.js JavaScript syntax checks: **passed** for the inline application code and `sw.js`.
- Static asset/manifest validation: **passed** (checks icon dimensions, PNG signatures, file links and service-worker shell).
- Headless browser local-DOM smoke test: **passed** (MTR initialization, favorites and bus tabs, and no uncaught page errors while external requests were blocked).
- Browser HTTP/local service-worker smoke test: **not available** because the sandbox blocks Chromium access to loopback.
- Live API endpoints: **not integration-tested**; transport data depends on external API availability and CORS.
- GitHub upload: **not completed** due to GitHub connector `403 Resource not accessible by integration`.

## Transport API audit (2026-12-13)

See `REVIEW-MINIBUS-FERRY.md` for minibus route and ferry company review. Operator API availability and cross-origin browser compatibility remain unverified in this environment.
