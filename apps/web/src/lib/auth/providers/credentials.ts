import CredentialsProvider from 'next-auth/providers/credentials'

export default () =>
  CredentialsProvider({
    name: 'credentials',
    credentials: {
      account: { label: 'Account', type: 'text' },
      password: { label: 'Password', type: 'password' },
    },
    async authorize(credentials) {
      if (!credentials?.account || !credentials?.password) return null

      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_PREFIX}/eace-learning/auths/login`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              account: credentials.account,
              password: credentials.password,
            }),
          }
        )

        if (!res.ok) return null

        const json = await res.json()

        if (!json.success || !json.data) return null

        const { accessToken, refreshToken, user } = json.data

        return {
          id: user.globalId,
          name: user.username,
          email: user.email,
          role: user.role,
          accessToken,
          refreshToken,
        }
      } catch {
        return null
      }
    },
  })
