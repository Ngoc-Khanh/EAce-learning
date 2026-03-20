import createMiddleware from 'next-intl/middleware'
import { NextRequest } from 'next/server'
import { LOCALE_COOKIE } from './lib/consts/cookies'
import { routing } from './lib/i18n'

const intlMiddleware = createMiddleware(routing)

export const config = {
  matcher: [
    '/',
    '/(vi|en)/:path*',
  ],
}

export default async function middleware(req: NextRequest) {
  const next = intlMiddleware(req)

  const locale = req.nextUrl.pathname.match(/^\/(vi|en)(\/|$)/)?.[1]
  if (locale) {
    req.cookies.set(LOCALE_COOKIE, locale)
    next.cookies.set(LOCALE_COOKIE, locale)
  }

  return next
}
