import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateHealthScore } from '../src/lib/health-score';

test('returns zero when no pages were crawled', () => {
  assert.equal(calculateHealthScore([], 0), 0);
});

test('caps issue impact at the number of crawled pages', () => {
  const score = calculateHealthScore(
    [{ severity: 'CRITICAL', affected: 500 }],
    10
  );

  assert.equal(score, 4);
});

test('keeps healthy crawls at a maximum score of 100', () => {
  assert.equal(calculateHealthScore([], 100), 100);
});
