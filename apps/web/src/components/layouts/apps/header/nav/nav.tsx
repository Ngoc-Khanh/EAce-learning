'use client'

import {
  CERTIFICATES_ROUTE,
  COURSES_ROUTE,
  MY_COURSES_ROUTE,
  PAYMENTS_ROUTE,
} from '@/src/lib/consts/routes'
import { Link, usePathname } from '@/src/lib/i18n/routing'
import { api } from '@/src/lib/services/api'
import { useMyCoursesStore } from '@/src/stores/my-courses'
import { cn } from '@workspace/ui/lib/utils'
import { ArrowLeft, Award, Compass, CreditCard, GraduationCap } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'

const navItems = [
  { href: COURSES_ROUTE, icon: Compass, key: 'explore' },
  { href: MY_COURSES_ROUTE, icon: GraduationCap, key: 'myCourses' },
  { href: CERTIFICATES_ROUTE, icon: Award, key: 'certificates' },
  { href: PAYMENTS_ROUTE, icon: CreditCard, key: 'payments' },
] as const

interface BreadcrumbInfo {
  navKey: string
  parentHref: string
  title: string
}

export function Nav() {
  const t = useTranslations('common.nav')
  const pathname = usePathname()
  // Detect detail pages
  const courseDetailMatch = pathname.match(/^\/apps\/courses\/([^/]+)(?:\/learn\/[^/]+)?$/)
  const myCourseDetailMatch = pathname.match(
    /^\/apps\/my-courses\/([^/]+)(?:\/manage)?$/
  )

  const [breadcrumb, setBreadcrumb] = useState<BreadcrumbInfo | null>(null)

  useEffect(() => {
    if (courseDetailMatch) {
      const slug = courseDetailMatch[1]
      api
        .get<{ course: { title: string } }>(`/eace-learning/courses/${slug}`)
        .then((res) => {
          if (res.success && res.data) {
            setBreadcrumb({
              navKey: 'explore',
              parentHref: COURSES_ROUTE,
              title: res.data.course.title,
            })
          }
        })
    } else if (myCourseDetailMatch) {
      const slug = myCourseDetailMatch[1]
      // Try from zustand store first
      const cached = useMyCoursesStore
        .getState()
        .courses.find((c) => c.slug === slug)
      if (cached) {
        setBreadcrumb({
          navKey: 'myCourses',
          parentHref: MY_COURSES_ROUTE,
          title: cached.title,
        })
      } else {
        api
          .get<{ course: { title: string } }>(`/eace-learning/courses/${slug}`)
          .then((res) => {
            if (res.success && res.data) {
              setBreadcrumb({
                navKey: 'myCourses',
                parentHref: MY_COURSES_ROUTE,
                title: res.data.course.title,
              })
            }
          })
      }
    } else {
      setBreadcrumb(null)
    }
  }, [pathname])

  return (
    <nav className="flex items-center space-x-1">
      {navItems.map(({ href, icon: Icon, key }) => {
        const isActive = pathname.startsWith(href)

        // Breadcrumb mode for this nav item
        if (breadcrumb && breadcrumb.navKey === key) {
          return (
            <Link
              key={key}
              href={breadcrumb.parentHref}
              className="group/bread flex h-8 items-center gap-1.5 rounded-xl bg-secondary px-3"
            >
              <div className="relative size-4 shrink-0">
                <Icon className="absolute inset-0 size-4 text-foreground transition-opacity group-hover/bread:opacity-0" />
                <ArrowLeft className="absolute inset-0 size-4 text-foreground opacity-0 transition-opacity group-hover/bread:opacity-100" />
              </div>
              <span className="text-sm font-bold text-foreground">
                {t(key)}
              </span>
              <span className="text-text-quaternary">/</span>
              <span className="max-w-40 truncate text-sm font-bold text-foreground">
                {breadcrumb.title}
              </span>
            </Link>
          )
        }

        return (
          <Link
            key={key}
            href={href}
            className={cn(
              'group/nav relative flex h-8 items-center gap-1.5 rounded-xl px-3 text-sm font-medium transition-colors',
              isActive
                ? 'bg-accent text-foreground'
                : 'text-muted-foreground hover:bg-accent hover:text-foreground'
            )}
          >
            <Icon className="size-4 shrink-0" />
            <span className="hidden min-[1280px]:inline">{t(key)}</span>
          </Link>
        )
      })}
    </nav>
  )
}
