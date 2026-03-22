'use client'

import {
  CERTIFICATES_ROUTE,
  COURSES_ROUTE,
  MY_COURSES_ROUTE,
} from '@/src/lib/consts/routes'
import { Link, usePathname } from '@/src/lib/i18n/routing'
import { cn } from '@workspace/ui/lib/utils'
import { Award, Compass, GraduationCap } from 'lucide-react'
import { useTranslations } from 'next-intl'

const navItems = [
  { href: COURSES_ROUTE, icon: Compass, key: 'explore' },
  { href: MY_COURSES_ROUTE, icon: GraduationCap, key: 'myCourses' },
  { href: CERTIFICATES_ROUTE, icon: Award, key: 'certificates' },
] as const

export function Nav() {
  const t = useTranslations('common.nav')
  const pathname = usePathname()

  return (
    <nav className="flex items-center space-x-1">
      {navItems.map(({ href, icon: Icon, key }) => {
        const isActive = pathname.startsWith(href)

        return (
          <Link
            key={key}
            href={href}
            className={cn(
              'relative flex h-8 items-center gap-1.5 rounded-xl px-3 text-sm font-medium transition-colors',
              isActive
                ? 'bg-accent text-foreground'
                : 'text-muted-foreground hover:bg-accent hover:text-foreground',
            )}
          >
            <Icon className="size-4" />
            <span className="hidden min-[1280px]:inline">{t(key)}</span>
          </Link>
        )
      })}
    </nav>
  )
}
