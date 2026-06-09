import { Queue } from 'bullmq';
import { createRedisConnectionOptions } from '@/lib/redis-connection';

let queue: Queue | null = null;

export function getCrawlQueue(): Queue {
  if (queue) return queue;

  const redisUrl = process.env.REDIS_URL;
  if (!redisUrl) throw new Error('REDIS_URL is not configured.');

  queue = new Queue('seo-crawls', {
    connection: createRedisConnectionOptions(redisUrl)
  });

  return queue;
}
