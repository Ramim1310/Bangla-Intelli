import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

export function proxy(request: Parameters<typeof intlMiddleware>[0]) {
  return intlMiddleware(request);
}

export const config = {
  // Match all routes except Next.js internals, API routes, and static files
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
