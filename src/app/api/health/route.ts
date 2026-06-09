import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const mockData = process.env.USE_MOCK_DATA !== 'false';
  return NextResponse.json({
    status: 'ok',
    service: 'cnr-seo-audit-dashboard',
    version: '1.1.0',
    timestamp: new Date().toISOString(),
    node: process.version,
    mode: mockData ? 'mock' : 'live',
    databaseConfigured: Boolean(process.env.DATABASE_URL),
    redisConfigured: Boolean(process.env.REDIS_URL),
    workerConfigured: Boolean(process.env.SF_EXECUTABLE)
  });
}
