'use client'

import { useAppContext } from '@/src/components/layouts/apps/providers'
import { DASHBOARD_ROUTE } from '@/src/lib/consts/routes'
import { Link, usePathname } from '@/src/lib/i18n/routing'
import { cn } from '@workspace/ui/lib/utils'
import { LayoutDashboard } from 'lucide-react'
import { useTranslations } from 'next-intl'

const ALLOWED_ROLES = ['ADMIN', 'INSTRUCTOR', 'STUDENT']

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
        'flex h-8 items-center gap-1.5 rounded-xl px-3 text-sm font-medium transition-colors',
        isActive
          ? 'bg-accent text-foreground'
          : 'text-muted-foreground hover:bg-accent hover:text-foreground',
      )}
    >
      <LayoutDashboard className="size-4" />
      {t('dashboard')}
    </Link>
  )
}
