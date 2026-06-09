import { createHmac, timingSafeEqual } from 'node:crypto';

const COOKIE_NAME = 'cnr_seo_session';

export function getSessionCookieName() {
  return COOKIE_NAME;
}

export function isDashboardProtectionEnabled() {
  return Boolean(process.env.DASHBOARD_PASSWORD);
}

export function getExpectedSessionToken() {
  const password = process.env.DASHBOARD_PASSWORD || '';
  const secret = process.env.DASHBOARD_SECRET || password || 'local-development-only';
  return createHmac('sha256', secret).update(`cnr-seo:${password}`).digest('hex');
}

export function passwordsMatch(input: string) {
  const expected = Buffer.from(process.env.DASHBOARD_PASSWORD || '');
  const received = Buffer.from(input || '');
  if (expected.length !== received.length) return false;
  return timingSafeEqual(expected, received);
}
