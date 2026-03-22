'use client'

import { isDev, isProd } from '@/src/lib/utils/env'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { FC, PropsWithChildren } from 'react'

const STALE_TIME = 1000 * 60 * 30 // 30 minutes

const client = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        if (isDev) console.log({ failureCount, error })
        if (failureCount > 0 && isDev) return false
        if (failureCount > 3 && isProd) return false
        if (
          error instanceof Error &&
          'status' in error &&
          [401, 403].includes(error.status as number)
        )
          return false

        return true
      },
      refetchOnWindowFocus: isProd,
      staleTime: STALE_TIME,
    },
  },
})

export const TanstackQueryInitializer: FC<PropsWithChildren> = (props) => {
  const { children } = props
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}
