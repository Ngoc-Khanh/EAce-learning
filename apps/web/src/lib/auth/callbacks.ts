import type { AuthOptions } from 'next-auth'

export const callbacks: AuthOptions['callbacks'] = {
  async jwt({ token, user }) {
    if (user) {
      token.id = user.id
      token.role = user.role
      token.accessToken = user.accessToken
      token.refreshToken = user.refreshToken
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
