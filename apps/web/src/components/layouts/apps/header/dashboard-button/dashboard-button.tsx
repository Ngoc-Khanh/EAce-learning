'use client'

import { useAppContext } from '@/src/components/layouts/apps/providers'
import { DASHBOARD_ROUTE } from '@/src/lib/consts/routes'
import { Link, usePathname } from '@/src/lib/i18n/routing'
import { cn } from '@workspace/ui/lib/utils'
import { LayoutDashboard } from 'lucide-react'
import { useTranslations } from 'next-intl'

const ALLOWED_ROLES = ['ADMIN', 'INSTRUCTOR']

export function DashboardButton() {
  const { userInfo } = useAppContext()
  const t = useTranslations('common.nav')

  const pathname = usePathname()
  const isActive = pathname.startsWith(DASHBOARD_ROUTE)

  if (!ALLOWED_ROLES.includes(userInfo.role)) return null

  return (
    <Link
      href={DASHBOARD_ROUTE}
      className={cn(
        'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
        isActive
          ? 'bg-zinc-700 text-white hover:bg-zinc-600'
          : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white'
      )}
    >
      <LayoutDashboard className="size-4" />
      {t('dashboard')}
    </Link>
  )
}
