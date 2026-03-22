'use client'

import { useAppContext } from '@/src/components/layouts/apps/providers'
import { DASHBOARD_ROUTE } from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n/routing'
import { Button } from '@workspace/ui/components/button'
import { LayoutDashboard } from 'lucide-react'
import { useTranslations } from 'next-intl'

const ALLOWED_ROLES = ['ADMIN', 'INSTRUCTOR']

export function DashboardButton() {
  const { userInfo } = useAppContext()
  const t = useTranslations('common.nav')

  if (!ALLOWED_ROLES.includes(userInfo.role)) return null

  return (
    <Button variant="outline" size="sm" asChild className="border-zinc-700 bg-transparent text-zinc-300 hover:bg-white/10 hover:text-white">
      <Link href={DASHBOARD_ROUTE} className="gap-1.5">
        <LayoutDashboard className="size-4" />
        {t('dashboard')}
      </Link>
    </Button>
  )
}
