import type { AuthOptions } from 'next-auth'
import { CSRF_TOKEN_COOKIE, SESSION_COOKIE } from '../consts/cookies'
import { LOGIN_ROUTE } from '../consts/routes'
import { callbacks } from './callbacks'
import { Credentials } from './providers'

export const options: AuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: LOGIN_ROUTE,
    error: LOGIN_ROUTE,
  },
  callbacks,
  session: {
    strategy: 'jwt',
    maxAge: 7 * 24 * 60 * 60, // 7 days
  },
  cookies: {
    csrfToken: {
      name: CSRF_TOKEN_COOKIE,
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: true,
      },
    },
    sessionToken: {
      name: SESSION_COOKIE,
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: true,
      },
    },
  },
  providers: [Credentials()],
}
