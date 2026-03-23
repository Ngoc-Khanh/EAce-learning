'use client'

import { useAppContext } from '@/src/components/layouts/apps/providers'
import { ADMIN_ROUTE } from '@/src/lib/consts/routes'
import { Link, usePathname } from '@/src/lib/i18n/routing'
import { cn } from '@workspace/ui/lib/utils'
import { ShieldCheck } from 'lucide-react'
import { useTranslations } from 'next-intl'

export function AdminNav() {
  const { userInfo } = useAppContext()
  const t = useTranslations('common.nav')
  const pathname = usePathname()

  if (userInfo.role !== 'ADMIN') return null

  const isActive = pathname.startsWith('/apps/admin')

  return (
    <Link
      href={ADMIN_ROUTE}
      className={cn(
        'flex h-8 items-center gap-1.5 rounded-xl px-3 text-sm font-medium transition-colors',
        isActive
          ? 'bg-accent text-foreground'
          : 'text-muted-foreground hover:bg-accent hover:text-foreground'
      )}
    >
      <ShieldCheck className="size-4" />
      <span className="hidden min-[1280px]:inline">{t('admin')}</span>
    </Link>
  )
}
