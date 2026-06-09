import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getExpectedSessionToken, getSessionCookieName, passwordsMatch } from '@/lib/session';

const schema = z.object({ password: z.string().min(1), next: z.string().optional() });

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success || !passwordsMatch(parsed.data.password)) {
    return NextResponse.json({ error: 'Incorrect password.' }, { status: 401 });
  }

  const next = parsed.data.next?.startsWith('/') && !parsed.data.next.startsWith('//') ? parsed.data.next : '/';
  const response = NextResponse.json({ ok: true, next });
  response.cookies.set(getSessionCookieName(), getExpectedSessionToken(), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 12
  });
  return response;
}
