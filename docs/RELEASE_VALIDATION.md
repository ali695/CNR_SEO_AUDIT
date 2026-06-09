# Release validation

Release: **1.1.0**

Validation date: **2026-06-09**

## Completed checks

- Clean dependency installation with `npm ci`
- Preflight validation passed
- Unsafe live-mode configuration was rejected
- Complete live-mode configuration passed preflight
- TypeScript strict check passed
- All 6 automated tests passed
- Next.js production build passed
- `npm audit` reported 0 vulnerabilities
- All 12 static and dynamic routes generated successfully
- Production server started successfully
- Homepage returned HTTP 200
- Security headers were present
- `/api/health` returned HTTP 200 and version 1.1.0
- `/api/projects` returned seeded project data
- `/api/crawls` accepted a valid crawl request in seeded-data mode
- `/api/crawls` rejected an unsafe project ID with HTTP 400
- `/api/auth/login` rejected malformed JSON with HTTP 401
- Repository scan found no Screaming Frog licence key

## Build routes

- `/`
- `/projects`
- `/projects/[id]`
- `/history`
- `/reports`
- `/profiles`
- `/settings`
- `/login`
- `/api/health`
- `/api/projects`
- `/api/crawls`
- `/api/auth/login`
- `/api/auth/logout`
