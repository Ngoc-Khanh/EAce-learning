'use client'

import { isDev, isStaging } from '@/src/lib/utils/env'
import { FlaskConical, Terminal } from 'lucide-react'

const envConfig: Record<
  string,
  { label: string; icon: typeof Terminal; className: string }
> = {
  development: {
    label: 'DEVELOPMENT',
    icon: Terminal,
    className:
      'border-orange-500 bg-orange-500/20 text-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.4)] dark:border-orange-400 dark:bg-orange-400/20 dark:text-orange-400 dark:shadow-[0_0_8px_rgba(251,146,60,0.4)]',
  },
  staging: {
    label: 'STAGING',
    icon: FlaskConical,
    className:
      'border-violet-500 bg-violet-500/20 text-violet-500 shadow-[0_0_8px_rgba(139,92,246,0.4)] dark:border-violet-400 dark:bg-violet-400/20 dark:text-violet-400 dark:shadow-[0_0_8px_rgba(167,139,250,0.4)]',
  },
}

export function EnvNav() {
  const env = isDev ? 'development' : isStaging ? 'staging' : null

  if (!env) return null

  const { label, icon: Icon, className } = envConfig[env]!

  return (
    <div
      className={`mr-2 flex h-5.5 items-center rounded-md border px-2 text-xs font-medium ${className}`}
    >
      <Icon className="size-3" />
      <span className="ml-1">{label}</span>
    </div>
  )
}
