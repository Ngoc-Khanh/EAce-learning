import createMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse } from 'next/server'
import { LOCALE_COOKIE, SESSION_COOKIE } from './lib/consts/cookies'
import { APPS_ROUTE, LOGIN_ROUTE } from './lib/consts/routes'
import { routing } from './lib/i18n'

const intlMiddleware = createMiddleware(routing)

export const config = {
  matcher: ['/', '/(vi|en)/:path*'],
}

// Protected routes that require authentication
const PROTECTED_PATHS = [
  '/apps/profile',
  '/apps/my-courses',
  '/apps/dashboard',
  '/apps/notifications',
  '/apps/certificates',
]

// Public paths under protected routes (no auth required)
const PUBLIC_PATHS = ['/apps/certificates/verify']

// Auth routes that authenticated users should not access
const AUTH_PATHS = ['/login', '/register', '/forgot-password']

function getPathWithoutLocale(pathname: string): string {
  return pathname.replace(/^\/(vi|en)/, '') || '/'
}

export default async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const isAuthenticated = req.cookies.has(SESSION_COOKIE)
  const pathWithoutLocale = getPathWithoutLocale(pathname)
  const locale =
    pathname.match(/^\/(vi|en)(\/|$)/)?.[1] ?? routing.defaultLocale

  // Redirect authenticated users from root to apps
  if (isAuthenticated && (pathname === '/' || pathname.match(/^\/(vi|en)$/))) {
    return NextResponse.redirect(new URL(`/${locale}${APPS_ROUTE}`, req.url))
  }

  // Redirect authenticated users away from auth pages
  if (isAuthenticated && AUTH_PATHS.some((p) => pathWithoutLocale.startsWith(p))) {
    return NextResponse.redirect(new URL(`/${locale}${APPS_ROUTE}`, req.url))
  }

  // Redirect unauthenticated users from protected routes to login
  const isPublicPath = PUBLIC_PATHS.some((p) => pathWithoutLocale.startsWith(p))
  if (
    !isAuthenticated &&
    !isPublicPath &&
    PROTECTED_PATHS.some((p) => pathWithoutLocale.startsWith(p))
  ) {
    const callbackUrl = encodeURIComponent(pathname)
    return NextResponse.redirect(
      new URL(`/${locale}${LOGIN_ROUTE}?callbackUrl=${callbackUrl}`, req.url)
    )
  }

  const next = intlMiddleware(req)

  if (locale) {
    req.cookies.set(LOCALE_COOKIE, locale)
    next.cookies.set(LOCALE_COOKIE, locale)
  }

  return next
}
