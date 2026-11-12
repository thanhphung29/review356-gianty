import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Skip api, Next internals and any file with an extension (images, fonts, video, robots...).
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
