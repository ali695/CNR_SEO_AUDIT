# Screaming Frog worker setup

## Requirements

- Paid Screaming Frog SEO Spider licence
- Screaming Frog installed and activated on the worker machine
- Node.js 22
- Access to the hosted Redis instance
- A saved `.seospiderconfig` profile

## Windows environment example

```env
USE_MOCK_DATA=false
REDIS_URL="rediss://your-hosted-redis-url"
DASHBOARD_PASSWORD="choose-a-private-password"
DASHBOARD_SECRET="generate-a-long-random-secret"
SF_EXECUTABLE="C:\\Program Files (x86)\\Screaming Frog SEO Spider\\ScreamingFrogSEOSpiderCli.exe"
SF_CONFIG_PATH="C:\\seo-audit\\agency-profile.seospiderconfig"
SF_OUTPUT_ROOT="C:\\seo-audit\\crawls"
SF_EXPORT_TABS="Internal:All,Response Codes:All,Page Titles:All,Meta Description:All,H1:All,H2:All,Canonicals:All,Directives:All,Images:All,Structured Data:All"
```

## Validate the CLI

```powershell
& "C:\Program Files (x86)\Screaming Frog SEO Spider\ScreamingFrogSEOSpiderCli.exe" --help export-tabs
```

## Start the worker

```powershell
npm ci
npm run preflight
npm run worker
```

## Licence safety

The licence remains activated inside Screaming Frog on the worker machine. The key is not required in the dashboard, database, GitHub repository or Vercel environment.
