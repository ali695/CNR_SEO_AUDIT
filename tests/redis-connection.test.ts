import assert from 'node:assert/strict';
import test from 'node:test';
import { createRedisConnectionOptions } from '../src/lib/redis-connection';

test('parses secure Redis URLs for BullMQ', () => {
  const options = createRedisConnectionOptions(
    'rediss://user:p%40ss@example.com:6380/2'
  );

  assert.equal(options.host, 'example.com');
  assert.equal(options.port, 6380);
  assert.equal(options.username, 'user');
  assert.equal(options.password, 'p@ss');
  assert.equal(options.db, 2);
  assert.deepEqual(options.tls, {});
  assert.equal(options.maxRetriesPerRequest, 1);
});

test('uses worker-safe retry settings', () => {
  const options = createRedisConnectionOptions('redis://localhost', true);

  assert.equal(options.db, 0);
  assert.equal(options.maxRetriesPerRequest, null);
});

test('rejects unsupported protocols and database values', () => {
  assert.throws(
    () => createRedisConnectionOptions('https://example.com'),
    /must begin with redis/
  );
  assert.throws(
    () => createRedisConnectionOptions('redis://localhost/not-a-number'),
    /invalid database number/
  );
});
