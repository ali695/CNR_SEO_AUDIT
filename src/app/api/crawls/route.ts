import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const requestSchema = z.object({
  projectId: z.string().regex(/^[a-z0-9][a-z0-9_-]{0,99}$/i),
  url: z.string().url().refine((value) => ['http:', 'https:'].includes(new URL(value).protocol))
});

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid crawl request.', details: parsed.error.flatten() }, { status: 400 });

  if (process.env.USE_MOCK_DATA !== 'false') {
    return NextResponse.json({ jobId: `mock-${Date.now()}`, status: 'QUEUED', mode: 'mock' }, { status: 202 });
  }

  if (!process.env.REDIS_URL) {
    return NextResponse.json({ error: 'Live crawling requires REDIS_URL and an active worker.' }, { status: 503 });
  }

  const { getCrawlQueue } = await import('@/server/queue');
  const crawlQueue = getCrawlQueue();
  const job = await crawlQueue.add('run-crawl', parsed.data, {
    removeOnComplete: 50,
    removeOnFail: 100,
    attempts: 2,
    backoff: { type: 'exponential', delay: 30000 }
  });

  return NextResponse.json({ jobId: job.id, status: 'QUEUED', mode: 'live' }, { status: 202 });
}
