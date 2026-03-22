'use client'

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@workspace/ui/components/avatar'
import { Button } from '@workspace/ui/components/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@workspace/ui/components/dropdown-menu'
import {
  Bell,
  GraduationCap,
  Languages,
  LogOut,
  Moon,
  Sun,
  User,
} from 'lucide-react'
import { signOut, useSession } from 'next-auth/react'
import { useLocale, useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import { usePathname as useNextPathname } from 'next/navigation'
import { useEffect } from 'react'
import { toast } from 'sonner'
import { useSocketContext } from 'src/components/providers/socket'
import {
  CERTIFICATES_ROUTE,
  COURSES_ROUTE,
  DASHBOARD_ROUTE,
  LOGIN_ROUTE,
  MY_COURSES_ROUTE,
  NOTIFICATIONS_ROUTE,
  PROFILE_ROUTE,
  REGISTER_ROUTE,
  ROOT_ROUTE,
} from 'src/lib/consts/routes'
import { Link } from 'src/lib/i18n'
import { type Locale, localeOptions } from 'src/lib/i18n/consts'

export function Header() {
  const t = useTranslations('layout')
  const ta = useTranslations('auth')
  const { data: session } = useSession()
  const { theme, setTheme } = useTheme()
  const locale = useLocale() as Locale
  const pathname = useNextPathname()

  function switchLocale(newLocale: Locale) {
    const pathWithoutLocale =
      pathname.replace(
        new RegExp(`^/(${Object.keys(localeOptions).join('|')})(/|$)`),
        '$2'
      ) || '/'
    window.location.href = `/${newLocale}${pathWithoutLocale.startsWith('/') ? '' : '/'}${pathWithoutLocale}`
  }

  const user = session?.user
  const { unreadCount, lastNotification } = useSocketContext()

  useEffect(() => {
    if (lastNotification) {
      toast(lastNotification.title, {
        description: lastNotification.message,
      })
    }
  }, [lastNotification])

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="mx-auto flex h-14 max-w-7xl items-center px-4">
        {/* Logo */}
        <Link href={ROOT_ROUTE} className="flex items-center gap-2 font-bold">
          <GraduationCap className="size-6 text-primary" />
          <span className="hidden sm:inline">EAce Learning</span>
        </Link>

        {/* Nav links */}
        <nav className="ml-8 hidden items-center gap-4 text-sm md:flex">
          <Link
            href={ROOT_ROUTE}
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            {t('nav.home')}
          </Link>
          <Link
            href={COURSES_ROUTE}
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            {t('nav.courses')}
          </Link>
          {user && (
            <Link
              href={MY_COURSES_ROUTE}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {t('nav.myCourses')}
            </Link>
          )}
          {user && (
            <Link
              href={CERTIFICATES_ROUTE}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {t('nav.certificates')}
            </Link>
          )}
          {user &&
            ['admin', 'instructor'].includes(
              ((user as any).role as string)?.toLowerCase()
            ) && (
              <Link
                href={DASHBOARD_ROUTE}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {t('nav.dashboard')}
              </Link>
            )}
        </nav>

        {/* Right section */}
        <div className="ml-auto flex items-center gap-2">
          {/* Notification bell */}
          {user && (
            <Link href={NOTIFICATIONS_ROUTE}>
              <Button variant="ghost" size="icon-sm" className="relative">
                <Bell className="size-4" />
                {unreadCount > 0 && (
                  <span className="text-destructive-foreground absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px]">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </Button>
            </Link>
          )}

          {/* Locale switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon-sm">
                <Languages className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {(Object.entries(localeOptions) as [Locale, string][]).map(
                ([key, label]) => (
                  <DropdownMenuItem
                    key={key}
                    onClick={() => switchLocale(key)}
                    className={locale === key ? 'bg-muted' : ''}
                  >
                    {label}
                  </DropdownMenuItem>
                )
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme toggle */}
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            <Sun className="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
            <Moon className="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          </Button>

          {/* User menu or auth buttons */}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2 pl-1.5">
                  <Avatar className="size-6">
                    <AvatarImage src={user.image ?? undefined} />
                    <AvatarFallback className="text-xs">
                      {user.name?.[0]?.toUpperCase() ?? 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden max-w-25 truncate sm:inline">
                    {user.name}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <div className="px-2 py-1.5">
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={PROFILE_ROUTE} className="cursor-pointer">
                    <User className="mr-2 size-4" />
                    {t('userMenu.profile')}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() =>
                    signOut({ callbackUrl: `/${locale}${LOGIN_ROUTE}` })
                  }
                  className="cursor-pointer text-destructive focus:text-destructive"
                >
                  <LogOut className="mr-2 size-4" />
                  {t('userMenu.logout')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Button asChild variant="ghost" size="sm">
                <Link href={LOGIN_ROUTE}>{ta('login.submit')}</Link>
              </Button>
              <Button asChild size="sm">
                <Link href={REGISTER_ROUTE}>{ta('register.submit')}</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
