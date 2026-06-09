# Architecture

## Vercel application

- Next.js dashboard
- Password protection
- Seeded agency data
- Project and audit workspaces
- Crawl queue API
- Health endpoint

## Redis and BullMQ

When `REDIS_URL` is configured, crawl requests are added to the `seo-crawls` queue. A single worker processes jobs sequentially.

## Screaming Frog worker

The worker runs on the licensed Windows computer. It receives a URL, starts the Screaming Frog CLI in headless mode, saves the crawl and exports configured tabs.

## Current release modes

### Seeded-data deployment

```env
USE_MOCK_DATA=true
```

The full dashboard is available immediately and project additions persist in the current browser.

### Connected crawl queue

```env
USE_MOCK_DATA=false
REDIS_URL=rediss://...
```

The dashboard sends crawl jobs to Redis. The Windows worker must use the same Redis URL.

## Future data ingestion

The interface, queue and crawler worker are separated deliberately. Screaming Frog CSV ingestion and shared cross-device audit storage can be added without redesigning the dashboard.
