import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { NuqsAdapter } from 'nuqs/adapters/next'
import * as React from 'react'
import { Toaster } from 'sonner'
import { TanstackQueryInitializer } from './query-client'
import { AuthSessionProvider } from './session'
import { SocketProvider } from './socket'
import { ThemeProvider } from './theme'

export function Providers({ children }: { children: React.ReactNode }) {
  const messages = React.use(getMessages())

  return (
    <NextIntlClientProvider messages={messages}>
      <ThemeProvider>
        <NuqsAdapter>
          <TanstackQueryInitializer>
            <AuthSessionProvider>
              <SocketProvider>
                {children}
                <Toaster richColors />
              </SocketProvider>
            </AuthSessionProvider>
          </TanstackQueryInitializer>
        </NuqsAdapter>
      </ThemeProvider>
    </NextIntlClientProvider>
  )
}
