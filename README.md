# CNR SEO Audit Dashboard

Internal agency dashboard for technical SEO audits, Screaming Frog crawl jobs, issue review, crawl history and reporting.

## Release status

Version **1.1.0** is the corrected Vercel-ready release.

Verified with:

```bash
npm ci
npm run verify
npm audit
```

The production build completes successfully on Node.js 22. The homepage, health API, project API and crawl queue endpoint were smoke-tested after the build.

## Included

- Responsive agency overview for 10+ websites
- Project search and browser-persistent project creation
- Individual site-audit workspaces
- Weighted technical health scores
- Issue filters by severity and workflow status
- Crawled-page tables and CSV exports
- Internal-linking, performance, history and settings tabs
- Crawl profiles for WordPress, Shopify and JavaScript websites
- Client-reporting workspace
- Optional password protection
- Seeded-data mode for immediate Vercel deployment
- Redis and BullMQ crawl queue
- Screaming Frog headless CLI worker
- Security headers and noindex metadata
- GitHub Actions production-build verification

## Architecture

```text
Vercel dashboard and API
          |
          v
Hosted Redis crawl queue
          |
          v
Licensed Windows worker
Screaming Frog CLI and crawl exports
```

Screaming Frog stays installed and activated on the licensed Windows computer. The licence key is never stored in this repository or in Vercel.

## Vercel environment variables

For the first deployment:

```env
NEXT_PUBLIC_APP_NAME="CNR SEO Audit"
USE_MOCK_DATA="true"
APP_URL="https://your-project.vercel.app"
DASHBOARD_PASSWORD="choose-a-private-password"
DASHBOARD_SECRET="generate-a-long-random-secret"
```

`REDIS_URL` is only required when the external Screaming Frog worker is connected. Live crawl mode also requires `DASHBOARD_PASSWORD` and `DASHBOARD_SECRET`; the preflight check rejects an unprotected live queue.

## Local setup

Windows PowerShell:

```powershell
Copy-Item .env.example .env
npm ci
npm run dev
```

macOS or Linux:

```bash
cp .env.example .env
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Production verification

```bash
npm run verify
```

## Screaming Frog worker

On the licensed Windows computer, configure:

```env
REDIS_URL="redis://localhost:6379/0"
SF_EXECUTABLE="C:\\Program Files (x86)\\Screaming Frog SEO Spider\\ScreamingFrogSEOSpiderCli.exe"
SF_CONFIG_PATH="C:\\cnr-seo-audit\\agency-profile.seospiderconfig"
SF_OUTPUT_ROOT="C:\\cnr-seo-audit\\crawls"
```

Start the worker:

```powershell
npm run worker
```

## Security

- Keep the GitHub repository private.
- Never commit `.env` files.
- Never commit the Screaming Frog licence key.
- Use a long random `DASHBOARD_SECRET`.
- Keep crawl exports outside the repository.
- Review dependency updates opened by Dependabot.

## Licence

Proprietary internal software. No permission is granted to copy, modify or redistribute this repository outside CNR.

## Documentation

- `docs/GIT_AND_VERCEL.md`
- `docs/SCREAMING_FROG_SETUP.md`
- `docs/ARCHITECTURE.md`
- `docs/RELEASE_VALIDATION.md`
