# Changelog

## 1.1.0 - 2026-06-09

- Fixed the BullMQ Redis type conflict that caused GitHub Actions to fail.
- Removed the unused Prisma build dependency so Vercel and CI no longer depend on external Prisma engine downloads.
- Added a typed Redis URL parser shared by the API queue and Windows crawl worker.
- Added a reproducible package lock and `npm ci` workflow.
- Added automated tests for health scoring and Redis connection parsing.
- Patched PostCSS across direct and transitive dependencies.
- Hardened login redirects, live-mode preflight checks and crawl project IDs.
- Added Dependabot configuration and cross-platform Git attributes.
- Verified TypeScript, production build, API health endpoint and production server startup.
- Kept Screaming Frog credentials and licence data outside the repository.

## 1.0.0 - 2026-06-09

- Initial internal CNR SEO Audit dashboard.
