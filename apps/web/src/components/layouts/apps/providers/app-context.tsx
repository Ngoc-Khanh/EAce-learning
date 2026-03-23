'use client'

import { LOGIN_ROUTE } from '@/src/lib/consts/routes'
import { useRouter } from '@/src/lib/i18n/routing'
import { api } from '@/src/lib/services/api'
import { signOut, useSession } from 'next-auth/react'
import * as React from 'react'

type UserInfo = {
  id: string
  name: string
  email: string
  role: string
  avatar: string | null
  accessToken: string
  refreshToken: string
}

type AppContextValue = {
  userInfo: UserInfo
  isAuthenticated: boolean
  logout: () => Promise<void>
  updateAvatar: (url: string) => void
}

const AppContext = React.createContext<AppContextValue | null>(null)

export function useAppContext() {
  const context = React.useContext(AppContext)

  if (!context) {
    throw new Error('useAppContext must be used within <AppContextProvider>')
  }

  return context
}

export function AppContextProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [avatar, setAvatar] = React.useState<string | null>(null)

  const token = session?.user?.accessToken

  // Fetch avatar on mount
  React.useEffect(() => {
    if (!token) return
    api
      .get<{ user: { avatar: string | null } }>('/eace-learning/users/me', {
        token,
      })
      .then((res) => {
        if (res.success && res.data?.user?.avatar) {
          setAvatar(res.data.user.avatar)
        }
      })
  }, [token])

  const logout = React.useCallback(async () => {
    await signOut({ redirect: false })
    router.push(LOGIN_ROUTE)
  }, [router])

  const updateAvatar = React.useCallback((url: string) => {
    setAvatar(url)
  }, [])

  if (status === 'loading') return null

  if (status === 'unauthenticated') {
    router.push(LOGIN_ROUTE)
    return null
  }

  const userInfo: UserInfo = {
    id: session!.user.id,
    name: session!.user.name,
    email: session!.user.email,
    role: session!.user.role,
    avatar,
    accessToken: session!.user.accessToken,
    refreshToken: session!.user.refreshToken,
  }

  return (
    <AppContext.Provider
      value={{
        userInfo,
        isAuthenticated: true,
        logout,
        updateAvatar,
      }}
    >
      <div className="flex h-full flex-col overflow-hidden">
        <div className="bg-background relative flex grow flex-col overflow-hidden">
          {children}
        </div>
      </div>
    </AppContext.Provider>
  )
}
