/**
 * Absolute URL helpers.
 * Production domain is rahulaitla.vercel.app (no hyphen) — the hyphenated
 * rahul-aitla.vercel.app 307-redirects here, so canonicals must never use it.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://rahulaitla.vercel.app'
).replace(/\/$/, '');

export function abs(path = '/'): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
