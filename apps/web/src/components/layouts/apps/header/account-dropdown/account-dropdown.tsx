'use client'

import { useAppContext } from '@/src/components/layouts/apps/providers'
import { PROFILE_ROUTE, SETTINGS_ROUTE } from '@/src/lib/consts/routes'
import { Locale, locales } from '@/src/lib/i18n/consts'
import { Link, usePathname } from '@/src/lib/i18n/routing'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from '@workspace/ui/components/alert-dialog'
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
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@workspace/ui/components/dropdown-menu'
import { cn } from '@workspace/ui/lib/utils'
import {
  Computer,
  Globe,
  Loader2,
  LogOut,
  Moon,
  Palette,
  Settings,
  Sun,
  User,
} from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import { useState } from 'react'

function UserAvatar({
  name,
  avatar,
  ring = false,
}: {
  name: string
  avatar?: string | null
  ring?: boolean
}) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <Avatar
      className={
        ring ? 'ring-2 ring-green-500 ring-offset-2 ring-offset-card' : ''
      }
    >
      {avatar && <AvatarImage src={avatar} />}
      <AvatarFallback className="bg-primary text-xs font-medium text-primary-foreground">
        {initials}
      </AvatarFallback>
    </Avatar>
  )
}

function InlineThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  const themes = [
    { value: 'system', icon: Computer },
    { value: 'light', icon: Sun },
    { value: 'dark', icon: Moon },
  ] as const

  return (
    <div className="flex items-center gap-0.5 rounded-lg border border-border bg-secondary p-0.5">
      {themes.map(({ value, icon: Icon }) => (
        <Button
          key={value}
          variant="ghost"
          size="icon"
          className={cn(
            'size-7',
            theme === value && 'bg-background text-foreground shadow-sm'
          )}
          onClick={(e) => {
            e.preventDefault()
            setTheme(value)
          }}
        >
          <Icon className="size-3.5" />
        </Button>
      ))}
    </div>
  )
}

function InlineLocaleSwitcher() {
  const locale = useLocale() as Locale
  const pathname = usePathname()

  return (
    <div className="flex items-center gap-0.5 rounded-lg border border-border bg-secondary p-0.5">
      {locales.map((l) => (
        <Button
          key={l}
          variant="ghost"
          size="sm"
          className={cn(
            'h-7 px-2 text-xs',
            locale === l && 'bg-background text-foreground shadow-sm'
          )}
          onClick={(e) => {
            e.preventDefault()
            if (l !== locale) window.location.href = `/${l}${pathname}`
          }}
        >
          {l.toUpperCase()}
        </Button>
      ))}
    </div>
  )
}

export function AccountDropdown() {
  const { userInfo, logout } = useAppContext()
  const t = useTranslations('auth')
  const [logoutOpen, setLogoutOpen] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    await logout()
    setIsLoggingOut(false)
    setLogoutOpen(false)
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative size-9 rounded-full p-0">
            <UserAvatar name={userInfo.name} avatar={userInfo.avatar} ring />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-60">
          {/* User info */}
          <DropdownMenuLabel className="font-normal">
            <div className="flex items-center gap-3">
              <div className="flex min-w-0 grow flex-col">
                <p className="truncate text-sm font-medium">{userInfo.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {userInfo.email}
                </p>
              </div>
              <UserAvatar name={userInfo.name} avatar={userInfo.avatar} />
            </div>
          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          {/* Account & Settings */}
          <DropdownMenuItem asChild>
            <Link href={PROFILE_ROUTE} className="h-10 cursor-pointer">
              <User className="mr-2 size-4" />
              {t('menu.profile')}
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem asChild>
            <Link href={SETTINGS_ROUTE} className="h-10 cursor-pointer">
              <Settings className="mr-2 size-4" />
              {t('menu.settings')}
            </Link>
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          {/* Theme */}
          <DropdownMenuItem
            className="cursor-default focus:bg-transparent"
            onSelect={(e) => e.preventDefault()}
          >
            <Palette className="mr-2 size-4" />
            <span className="grow">{t('menu.theme')}</span>
            <InlineThemeSwitcher />
          </DropdownMenuItem>

          {/* Locale */}
          <DropdownMenuItem
            className="cursor-default focus:bg-transparent"
            onSelect={(e) => e.preventDefault()}
          >
            <Globe className="mr-2 size-4" />
            <span className="grow">{t('menu.language')}</span>
            <InlineLocaleSwitcher />
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          {/* Logout */}
          <DropdownMenuItem
            onClick={() => setLogoutOpen(true)}
            className="cursor-pointer text-destructive focus:text-destructive"
          >
            <LogOut className="mr-2 size-4 h-10" />
            {t('logout')}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Logout Confirmation Dialog */}
      <AlertDialog open={logoutOpen} onOpenChange={setLogoutOpen}>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-destructive/10">
              <LogOut className="size-5 text-destructive" />
            </AlertDialogMedia>
            <AlertDialogTitle>{t('logoutConfirm.title')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('logoutConfirm.description')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel variant="ghost" disabled={isLoggingOut}>
              {t('logoutConfirm.cancel')}
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={handleLogout}
              disabled={isLoggingOut}
            >
              {isLoggingOut ? (
                <>
                  <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                  {t('logoutConfirm.loggingOut')}
                </>
              ) : (
                t('logoutConfirm.confirm')
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
