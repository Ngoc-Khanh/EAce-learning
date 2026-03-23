import { getServerSession as nextAuthGetServerSession } from 'next-auth'
import { options } from './options'

export async function getServerAuth() {
  const session = await nextAuthGetServerSession(options)
  if (!session?.user) return null

  return {
    user: session.user,
    token: session.user.accessToken,
    role: session.user.role,
  }
}
