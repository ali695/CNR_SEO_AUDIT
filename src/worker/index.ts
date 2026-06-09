import { Worker } from 'bullmq';
import { createRedisConnectionOptions } from '@/lib/redis-connection';
import { runScreamingFrogCrawl } from '@/lib/screaming-frog';
import type { CrawlRunOptions } from '@/lib/screaming-frog';

const redisUrl = process.env.REDIS_URL;
if (!redisUrl) throw new Error('REDIS_URL is required to start the crawl worker.');
if (!process.env.SF_EXECUTABLE) {
  throw new Error('SF_EXECUTABLE is required to start the crawl worker.');
}

const worker = new Worker<CrawlRunOptions>(
  'seo-crawls',
  async (job) => {
    console.log(`[crawl:${job.id}] starting ${job.data.url}`);
    const result = await runScreamingFrogCrawl(job.data);
    console.log(`[crawl:${job.id}] completed ${result.outputDirectory}`);

    return result;
  },
  {
    connection: createRedisConnectionOptions(redisUrl, true),
    concurrency: 1
  }
);

worker.on('completed', (job) => {
  console.log(`[crawl:${job.id}] complete`);
});

worker.on('failed', (job, error) => {
  console.error(`[crawl:${job?.id}] failed`, error);
});

async function shutdown(signal: string): Promise<void> {
  console.log(`${signal} received. Closing worker.`);
  await worker.close();
  process.exit(0);
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));

console.log('CNR SEO Audit worker is listening for crawl jobs.');
