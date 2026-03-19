import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { NuqsAdapter } from 'nuqs/adapters/next'
import * as React from 'react'
import { Toaster } from 'sonner'
import { ThemeProvider } from './theme'

export function Providers({ children }: { children: React.ReactNode }) {
  const messages = React.use(getMessages())

  return (
    <NextIntlClientProvider messages={messages}>
      <NuqsAdapter>
        <ThemeProvider>
          {children}
          <Toaster richColors />
        </ThemeProvider>
      </NuqsAdapter>
    </NextIntlClientProvider>
  )
}
