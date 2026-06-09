import { NextResponse } from 'next/server';
import { projects } from '@/lib/mock-data';

export async function GET() {
  if (process.env.USE_MOCK_DATA !== 'false') return NextResponse.json({ projects, mode: 'mock' });
  return NextResponse.json({ error: 'Database project loading is not enabled yet.' }, { status: 501 });
}
