'use client'

import { LOGIN_ROUTE } from '@/src/lib/consts/routes'
import { useRouter } from '@/src/lib/i18n/routing'
import { signOut, useSession } from 'next-auth/react'
import * as React from 'react'

type UserInfo = {
  id: string
  name: string
  email: string
  role: string
  accessToken: string
  refreshToken: string
}

type AppContextValue = {
  userInfo: UserInfo
  isAuthenticated: boolean
  logout: () => Promise<void>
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

  const logout = React.useCallback(async () => {
    await signOut({ redirect: false })
    router.push(LOGIN_ROUTE)
  }, [router])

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
    accessToken: session!.user.accessToken,
    refreshToken: session!.user.refreshToken,
  }

  return (
    <AppContext.Provider
      value={{
        userInfo,
        isAuthenticated: true,
        logout,
      }}
    >
      <div className="flex h-full flex-col overflow-y-auto">
        <div className="bg-background-body relative flex grow flex-col overflow-x-hidden overflow-y-auto">
          {children}
        </div>
      </div>
    </AppContext.Provider>
  )
}
