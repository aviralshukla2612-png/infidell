import { NextRequest, NextResponse } from 'next/server';

export default function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // Already internally rewritten to /en — let Next.js serve the page directly
  if (req.headers.get('x-infidell-locale') === 'en') {
    return NextResponse.next();
  }

  // Redirect any visible /en or /en/... URL cleanly to / or /...
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const cleanPath = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
    const proto = req.headers.get('x-forwarded-proto') || req.nextUrl.protocol.replace(':', '');
    const host = req.headers.get('x-forwarded-host') || req.headers.get('host') || req.nextUrl.host;
    return NextResponse.redirect(`${proto}://${host}${cleanPath}${search}`, 308);
  }

  // Internally rewrite clean URLs (/, /about, /insights/...) to /en/...
  // Keep protocol http: so reverse-proxied requests (x-forwarded-proto: https)
  // never trigger a TLS handshake against Next.js's local HTTP server.
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set('x-infidell-locale', 'en');
  requestHeaders.set('X-NEXT-INTL-LOCALE', 'en');

  const rewriteUrl = req.nextUrl.clone();
  rewriteUrl.protocol = 'http:';
  rewriteUrl.pathname = pathname === '/' ? '/en' : `/en${pathname}`;
  rewriteUrl.search = search;

  return NextResponse.rewrite(rewriteUrl, {
    request: { headers: requestHeaders }
  });
}

export const config = {
  // Match all page routes, ignore api, static files, and _next
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
