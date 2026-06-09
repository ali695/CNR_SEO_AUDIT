import { existsSync } from 'node:fs';

const requiredFiles = [
  'package.json',
  'next.config.mjs',
  'src/app/page.tsx',
  'src/lib/mock-data.ts'
];

let failed = false;
for (const file of requiredFiles) {
  if (!existsSync(file)) {
    console.error(`Missing required file: ${file}`);
    failed = true;
  }
}

const mockMode = process.env.USE_MOCK_DATA !== 'false';
if (process.env.DASHBOARD_PASSWORD && !process.env.DASHBOARD_SECRET) {
  console.error('DASHBOARD_SECRET is required when DASHBOARD_PASSWORD is configured.');
  failed = true;
}

if (!mockMode && !process.env.DASHBOARD_PASSWORD) {
  console.error('DASHBOARD_PASSWORD is required when live crawling is enabled.');
  failed = true;
}

if (!mockMode && !process.env.REDIS_URL) {
  console.error('REDIS_URL is required when live crawling is enabled.');
  failed = true;
}

if (failed) process.exit(1);
console.log(`Preflight passed. Mode: ${mockMode ? 'mock/demo' : 'live crawl queue'}.`);
