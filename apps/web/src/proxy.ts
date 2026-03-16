import createMiddleware from 'next-intl/middleware'
import { NextRequest } from 'next/server'
import { LOCALE_COOKIE } from './lib/consts/cookies'
import { routing } from './lib/i18n'

const intlMiddleware = createMiddleware(routing)

export const config = {
  matcher: [
    '/',
    '/auth/signin',
    '/([a-z]{2}-[A-Z]{2,})',
    '/([a-z]{2}-[A-Z]{2,})/auth/signin',
  ],
}

export default async function middleware(req: NextRequest) {
  const next = intlMiddleware(req)

  const locale = req.nextUrl.pathname.match(
    /^\/([a-z]{2}-[A-Z]{2,})(\/|$)/
  )?.[1]
  if (locale) {
    req.cookies.set(LOCALE_COOKIE, locale)
    next.cookies.set(LOCALE_COOKIE, locale)
  }

  return next
}
