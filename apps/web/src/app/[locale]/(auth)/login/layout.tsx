import { Header } from '@/src/components/layouts/auth/header'
import * as React from 'react'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen w-full justify-center bg-zinc-100 p-6 dark:bg-[#1D1D20]">
      <div className="flex w-full shrink-0 flex-col items-center rounded-2xl border border-zinc-200 bg-white dark:border-white/8 dark:bg-[#222225]">
        <Header />
        <div className="flex w-full grow flex-col items-center justify-center px-6 md:px-27">
          <div className="flex w-full flex-col md:w-100">{children}</div>
        </div>
        <div className="px-8 py-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} EAce Learning, Inc. All rights reserved.
        </div>
      </div>
    </div>
  )
}
