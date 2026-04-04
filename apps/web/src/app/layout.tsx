import { Providers } from '@/src/components/providers'
import { cn } from '@workspace/ui/lib/utils'
import { Metadata } from 'next'
import { getLocale } from 'next-intl/server'
import { PublicEnvScript } from 'next-runtime-env'
import { Bricolage_Grotesque, Geist_Mono } from 'next/font/google'

import '@workspace/ui/globals.css'

export const metadata: Metadata = {
  title: {
    default: 'EAce Learning Platform',
    template: `%s | EAce Learning Platform`,
  },
  description:
    'Nền tảng học trực tuyến hàng đầu — khám phá hàng trăm khóa học, theo dõi tiến độ và nhận chứng chỉ hoàn thành.',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: `/manifest.json`,
  openGraph: {
    type: 'website',
    siteName: 'EAce Learning',
    title: 'EAce Learning Platform',
    description:
      'Nền tảng học trực tuyến hàng đầu — khám phá hàng trăm khóa học, theo dõi tiến độ và nhận chứng chỉ hoàn thành.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EAce Learning Platform',
    description:
      'Nền tảng học trực tuyến hàng đầu — khám phá hàng trăm khóa học, theo dõi tiến độ và nhận chứng chỉ hoàn thành.',
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL ?? 'https://eace-learning.com'
  ),
}

const fontSans = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-sans',
})

const fontMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const locale = await getLocale()

  return (
    <html lang={locale} className="h-full" suppressHydrationWarning>
      <head>
        <PublicEnvScript />
      </head>

      <body
        className={cn(
          'antialiased',
          fontMono.variable,
          'font-sans',
          fontSans.variable,
          'color-scheme h-full select-auto'
        )}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
