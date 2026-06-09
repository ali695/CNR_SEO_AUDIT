import type { RedisOptions } from 'bullmq';

/**
 * Convert a standard redis:// or rediss:// URL into BullMQ connection options.
 * BullMQ creates and owns the underlying ioredis connection, which avoids
 * duplicate ioredis type installations and works in CI, Vercel API routes,
 * and the dedicated Windows crawl worker.
 */
export function createRedisConnectionOptions(
  redisUrl: string,
  worker = false
): RedisOptions {
  const url = new URL(redisUrl);

  if (url.protocol !== 'redis:' && url.protocol !== 'rediss:') {
    throw new Error('REDIS_URL must begin with redis:// or rediss://.');
  }

  const rawDatabase = url.pathname.replace(/^\/+/, '');
  const db = rawDatabase === '' ? 0 : Number(rawDatabase);

  if (!Number.isInteger(db) || db < 0) {
    throw new Error('REDIS_URL contains an invalid database number.');
  }

  return {
    host: url.hostname,
    port: Number(url.port || 6379),
    username: url.username ? decodeURIComponent(url.username) : undefined,
    password: url.password ? decodeURIComponent(url.password) : undefined,
    db,
    tls: url.protocol === 'rediss:' ? {} : undefined,
    maxRetriesPerRequest: worker ? null : 1,
    enableReadyCheck: true,
    lazyConnect: false
  };
}
