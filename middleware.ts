import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  matcher: ['/', '/(de|en|es|fr|it|pt|nl|ru|zh|ja|ko|ar|hi|ur|tr|id|th|vi|pl|sv)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)']
};
