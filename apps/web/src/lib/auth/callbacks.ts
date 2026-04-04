import type { AuthOptions } from 'next-auth'

export const callbacks: AuthOptions['callbacks'] = {
  async jwt({ token, user }) {
    if (user) {
      token.id = user.id
      token.role = user.role
      token.accessToken = user.accessToken
      token.refreshToken = user.refreshToken
    }

    // Check if access token is about to expire (within 5 minutes)
    if (token.accessToken) {
      try {
        const tokenPart = (token.accessToken as string).split('.')[1]
        if (!tokenPart) return token
        const payload = JSON.parse(
          Buffer.from(tokenPart, 'base64').toString()
        )
        const expiresAt = payload.exp * 1000
        const fiveMinutes = 5 * 60 * 1000

        if (Date.now() > expiresAt - fiveMinutes && token.refreshToken) {
          const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_PREFIX}/eace-learning/auths/refresh`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                refreshToken: token.refreshToken,
              }),
            }
          )

          if (res.ok) {
            const json = await res.json()
            if (json.success && json.data) {
              token.accessToken = json.data.accessToken
              token.refreshToken = json.data.refreshToken
            }
          }
        }
      } catch {
        // If token parsing fails, keep existing tokens
      }
    }

    return token
  },

  async session({ session, token }) {
    if (session.user) {
      session.user.id = token.id as string
      session.user.role = token.role as string
      session.user.accessToken = token.accessToken as string
      session.user.refreshToken = token.refreshToken as string
    }
    return session
  },
}
