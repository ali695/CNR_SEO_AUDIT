import { NextRequest, NextResponse } from 'next/server';
import { getExpectedSessionToken, getSessionCookieName, isDashboardProtectionEnabled } from '@/lib/session';

const publicPaths = new Set(['/login', '/api/auth/login', '/api/health', '/favicon.ico']);

export function proxy(request: NextRequest) {
  if (!isDashboardProtectionEnabled()) return NextResponse.next();

  const pathname = request.nextUrl.pathname;
  if (publicPaths.has(pathname) || pathname.startsWith('/_next/')) return NextResponse.next();

  const session = request.cookies.get(getSessionCookieName())?.value;
  if (session === getExpectedSessionToken()) return NextResponse.next();

  if (pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'Unauthorised' }, { status: 401 });
  }

  const loginUrl = new URL('/login', request.url);
  loginUrl.searchParams.set('next', pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/((?!.*\\..*).*)']
};
