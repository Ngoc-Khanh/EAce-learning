import * as React from 'react'
import { Header } from 'src/components/layouts/header'

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Header />
      <main className="min-h-[calc(100svh-3.5rem)]">{children}</main>
    </>
  )
}
