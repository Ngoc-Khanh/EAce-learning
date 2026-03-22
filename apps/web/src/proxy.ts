import createMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse } from 'next/server'
import { LOCALE_COOKIE, SESSION_COOKIE } from './lib/consts/cookies'
import { APPS_ROUTE } from './lib/consts/routes'
import { routing } from './lib/i18n'

const intlMiddleware = createMiddleware(routing)

export const config = {
  matcher: ['/', '/(vi|en)/:path*'],
}

export default async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const isAuthenticated = req.cookies.has(SESSION_COOKIE)

  if (isAuthenticated && (pathname === '/' || pathname.match(/^\/(vi|en)$/))) {
    const locale = pathname.match(/^\/(vi|en)$/)?.[1] ?? routing.defaultLocale
    return NextResponse.redirect(new URL(`/${locale}${APPS_ROUTE}`, req.url))
  }

  const next = intlMiddleware(req)

  const locale = pathname.match(/^\/(vi|en)(\/|$)/)?.[1]
  if (locale) {
    req.cookies.set(LOCALE_COOKIE, locale)
    next.cookies.set(LOCALE_COOKIE, locale)
  }

  return next
}
