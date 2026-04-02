'use client'

import { useAppContext } from '@/src/components/layouts/apps/providers'
import { LOGIN_ROUTE } from '@/src/lib/consts/routes'
import { useTabParam } from '@/src/lib/hooks/use-tab-param'
import { useRouter } from '@/src/lib/i18n'
import { type Locale, locales } from '@/src/lib/i18n/consts'
import { usePathname } from '@/src/lib/i18n/routing'
import { api } from '@/src/lib/services/api'
import type { UserProfile } from '@/src/types/models'
import { UserRole, UserStatuses } from '@/src/types/models'
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@workspace/ui/components/avatar'
import { Button } from '@workspace/ui/components/button'
import { Input } from '@workspace/ui/components/input'
import { Label } from '@workspace/ui/components/label'
import { cn } from '@workspace/ui/lib/utils'
import {
  Bell,
  Camera,
  Check,
  Computer,
  Eye,
  EyeOff,
  Globe,
  KeyRound,
  Loader2,
  Mail,
  Moon,
  Palette,
  Sun,
  User,
  UserCircle,
} from 'lucide-react'
import { signOut, useSession } from 'next-auth/react'
import { useLocale, useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import * as React from 'react'
import { toast } from 'sonner'
import { AvatarCropDialog } from './_components/avatar-crop-dialog'

type Tab = 'profile' | 'password' | 'appearance' | 'notifications'

const roleBadgeColor: Record<string, string> = {
  STUDENT:
    'bg-blue-500/10 text-blue-500 dark:bg-blue-400/10 dark:text-blue-400',
  INSTRUCTOR:
    'bg-amber-500/10 text-amber-500 dark:bg-amber-400/10 dark:text-amber-400',
  ADMIN: 'bg-rose-500/10 text-rose-500 dark:bg-rose-400/10 dark:text-rose-400',
}

const statusDot: Record<string, string> = {
  ACTIVE: 'bg-emerald-400',
  INACTIVE: 'bg-gray-400',
  BANNED: 'bg-red-400',
}

const localeLabels: Record<string, string> = {
  vi: 'Tiếng Việt',
  en: 'English',
}

export default function ProfilePage() {
  const t = useTranslations('auth.profile')
  const tS = useTranslations('auth.settings')
  const tr = useTranslations('auth.roles')
  const ts = useTranslations('auth.statuses')
  const tv = useTranslations('auth.validation')
  const router = useRouter()
  const locale = useLocale()
  const { updateAvatar } = useAppContext()
  const { data: session, status } = useSession()

  const [activeTab, setActiveTab] = useTabParam<string>('profile')
  const [profile, setProfile] = React.useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isUpdatingPassword, setIsUpdatingPassword] = React.useState(false)
  const [showCurrentPassword, setShowCurrentPassword] = React.useState(false)
  const [showNewPassword, setShowNewPassword] = React.useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false)
  const [avatarPreview, setAvatarPreview] = React.useState<string | null>(null)
  const [cropDialogOpen, setCropDialogOpen] = React.useState(false)
  const [cropImageSrc, setCropImageSrc] = React.useState<string | null>(null)
  const avatarInputRef = React.useRef<HTMLInputElement>(null)
  const previousAvatarRef = React.useRef<string | null>(null)

  const token = session?.user?.accessToken

  React.useEffect(() => {
    if (status === 'unauthenticated') {
      router.push(LOGIN_ROUTE)
      return
    }

    if (status === 'authenticated' && token) {
      api
        .get<{ user: UserProfile }>('/eace-learning/users/me', { token })
        .then((res) => {
          if (res.success && res.data) {
            setProfile(res.data.user)
          }
        })
        .finally(() => setIsLoading(false))
    }
  }, [status, token, router])

  if (status === 'loading' || isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="size-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!profile) return null

  function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (event) => {
      setCropImageSrc(event.target?.result as string)
      setCropDialogOpen(true)
    }
    reader.readAsDataURL(file)
    // Reset input so user can re-select the same file
    e.target.value = ''
  }

  function handleAvatarCropped(previewUrl: string) {
    previousAvatarRef.current = avatarPreview ?? profile?.avatar ?? null
    setAvatarPreview(previewUrl)
    updateAvatar(previewUrl)
  }

  function handleAvatarUploaded(avatarUrl: string) {
    setAvatarPreview(avatarUrl)
    setProfile((prev) => (prev ? { ...prev, avatar: avatarUrl } : prev))
    updateAvatar(avatarUrl)
    previousAvatarRef.current = null
  }

  function handleAvatarUploadFailed() {
    const fallback = previousAvatarRef.current
    setAvatarPreview(fallback)
    updateAvatar(fallback ?? '')
    previousAvatarRef.current = null
  }

  async function handleProfileSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!token || !profile) return
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const firstName = formData.get('firstName') as string
    const lastName = formData.get('lastName') as string

    try {
      const res = await api.patch<{ message: string }>(
        '/eace-learning/users/me',
        { firstName, lastName },
        { token }
      )
      if (res.success) {
        setProfile((prev) => (prev ? { ...prev, firstName, lastName } : prev))
        toast.success(t('profileUpdated'))
      } else {
        toast.error(res.message?.[0] ?? t('error'))
      }
    } catch {
      toast.error(t('error'))
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handlePasswordSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsUpdatingPassword(true)

    const formData = new FormData(e.currentTarget)
    const currentPassword = formData.get('currentPassword') as string
    const newPassword = formData.get('newPassword') as string
    const confirmNewPassword = formData.get('confirmNewPassword') as string

    if (!newPassword || newPassword.length < 6) {
      toast.error(tv('passwordMin'))
      setIsUpdatingPassword(false)
      return
    }
    if (newPassword !== confirmNewPassword) {
      toast.error(tv('passwordMismatch'))
      setIsUpdatingPassword(false)
      return
    }

    try {
      const res = await api.patch<{ message: string }>(
        '/eace-learning/auths/change-password',
        { currentPassword, newPassword, confirmNewPassword },
        { token }
      )
      if (res.success) {
        toast.success(t('passwordUpdated'))
        signOut({ callbackUrl: `/${locale}/login` })
      } else {
        toast.error(res.message?.[0] ?? t('error'))
      }
    } catch {
      toast.error(t('error'))
    } finally {
      setIsUpdatingPassword(false)
    }
  }

  const initials =
    (profile.firstName?.[0] ?? '') + (profile.lastName?.[0] ?? '')

  const tabGroups = [
    {
      label: t('title'),
      items: [
        { key: 'profile' as const, icon: UserCircle, label: t('title') },
        {
          key: 'password' as const,
          icon: KeyRound,
          label: t('changePassword'),
        },
      ],
    },
    {
      label: tS('title'),
      items: [
        {
          key: 'appearance' as const,
          icon: Palette,
          label: tS('appearance'),
        },
        {
          key: 'notifications' as const,
          icon: Bell,
          label: tS('notifications'),
        },
      ],
    },
  ]

  const headerMap: Record<Tab, { title: string; desc?: string }> = {
    profile: { title: t('title'), desc: t('description') },
    password: { title: t('changePassword') },
    appearance: { title: tS('appearance'), desc: tS('appearanceDesc') },
    notifications: {
      title: tS('notifications'),
      desc: tS('notificationsDesc'),
    },
  }

  const header = headerMap[activeTab as Tab]

  return (
    <div className="flex h-full">
      {/* ── Sidebar ── */}
      <aside className="flex w-64 shrink-0 flex-col border-r border-border">
        {/* User card */}
        <div className="border-b border-border px-5 pt-8 pb-6">
          <div className="flex flex-col items-center gap-3">
            <div className="relative">
              <Avatar className="size-18 ring-2 ring-primary/20 ring-offset-2 ring-offset-background">
                <AvatarImage
                  src={avatarPreview ?? profile.avatar ?? undefined}
                />
                <AvatarFallback className="bg-primary/10 text-base font-semibold text-primary">
                  {initials || <User className="size-7" />}
                </AvatarFallback>
              </Avatar>
              <label
                htmlFor="avatar"
                className="absolute -right-0.5 -bottom-0.5 flex size-6 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
              >
                <Camera className="size-3" />
                <input
                  id="avatar"
                  name="avatar"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handleAvatarChange}
                />
              </label>
            </div>

            <div className="w-full text-center">
              <p className="truncate text-sm font-semibold text-foreground">
                {profile.firstName} {profile.lastName}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                @{profile.username}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <span
                className={cn(
                  'rounded-full px-2 py-0.5 text-[10px] font-semibold',
                  roleBadgeColor[profile.role] ?? roleBadgeColor.STUDENT
                )}
              >
                {tr(profile.role as UserRole)}
              </span>
              <span className="flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                <span
                  className={cn(
                    'size-1.5 rounded-full',
                    statusDot[profile.status] ?? statusDot.ACTIVE
                  )}
                />
                {ts(profile.status as UserStatuses)}
              </span>
            </div>
          </div>
        </div>

        {/* Email */}
        <div className="border-b border-border px-5 py-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Mail className="size-3.5 shrink-0 text-text-quaternary" />
            <span className="truncate">{profile.email}</span>
          </div>
        </div>

        {/* Nav groups */}
        <nav className="flex-1 overflow-y-auto px-3 pt-2 pb-4">
          {tabGroups.map((group) => (
            <div key={group.label} className="mt-2 first:mt-0">
              <p className="px-3 pb-1 text-[10px] font-semibold tracking-wider text-text-quaternary uppercase">
                {group.label}
              </p>
              <div className="space-y-0.5">
                {group.items.map(({ key, icon: Icon, label }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveTab(key)}
                    className={cn(
                      'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors',
                      activeTab === key
                        ? 'bg-accent text-foreground'
                        : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                    )}
                  >
                    <Icon className="size-4 shrink-0" />
                    {label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      {/* ── Content ── */}
      <div className="relative flex min-w-0 shrink-0 grow flex-col overflow-y-auto bg-background">
        {/* Sticky header */}
        <div className="sticky top-0 z-10 border-b border-border bg-background px-8 py-3">
          <h2 className="text-lg font-semibold text-foreground">
            {header.title}
          </h2>
          {header.desc && (
            <p className="text-xs text-muted-foreground">{header.desc}</p>
          )}
        </div>

        {/* Content */}
        <div className="grow px-8 pt-6 pb-8">
          {activeTab === 'profile' && (
            <ProfileTab
              profile={profile}
              isSubmitting={isSubmitting}
              t={t}
              onSubmit={handleProfileSubmit}
            />
          )}

          {activeTab === 'password' && (
            <PasswordTab
              isUpdatingPassword={isUpdatingPassword}
              showCurrentPassword={showCurrentPassword}
              showNewPassword={showNewPassword}
              showConfirmPassword={showConfirmPassword}
              setShowCurrentPassword={setShowCurrentPassword}
              setShowNewPassword={setShowNewPassword}
              setShowConfirmPassword={setShowConfirmPassword}
              t={t}
              onSubmit={handlePasswordSubmit}
            />
          )}

          {activeTab === 'appearance' && <AppearanceTab />}
          {activeTab === 'notifications' && <NotificationsTab />}
        </div>
      </div>

      <AvatarCropDialog
        open={cropDialogOpen}
        imageSrc={cropImageSrc}
        token={token!}
        onClose={() => setCropDialogOpen(false)}
        onCropped={handleAvatarCropped}
        onUploaded={handleAvatarUploaded}
        onUploadFailed={handleAvatarUploadFailed}
      />
    </div>
  )
}

/* ─── Profile Tab ─────────────────────────────────────── */

function ProfileTab({
  profile,
  isSubmitting,
  t,
  onSubmit,
}: {
  profile: UserProfile
  isSubmitting: boolean
  t: (key: string) => string
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void
}) {
  return (
    <form onSubmit={onSubmit} className="max-w-lg space-y-6">
      <fieldset className="space-y-3">
        <legend className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-text-quaternary uppercase">
          <User className="size-3.5" />
          {t('title')}
        </legend>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="firstName" className="text-xs">
              {t('firstName')}
            </Label>
            <Input
              id="firstName"
              name="firstName"
              defaultValue={profile.firstName}
              disabled={isSubmitting}
              className="h-9"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lastName" className="text-xs">
              {t('lastName')}
            </Label>
            <Input
              id="lastName"
              name="lastName"
              defaultValue={profile.lastName}
              disabled={isSubmitting}
              className="h-9"
            />
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-text-quaternary uppercase">
          <Mail className="size-3.5" />
          {t('email')} & {t('username')}
        </legend>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="username" className="text-xs">
              {t('username')}
            </Label>
            <Input
              id="username"
              value={profile.username}
              disabled
              className="h-9 bg-muted"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-xs">
              {t('email')}
            </Label>
            <Input
              id="email"
              value={profile.email}
              disabled
              className="h-9 bg-muted"
            />
          </div>
        </div>
      </fieldset>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            {t('saving')}
          </>
        ) : (
          t('save')
        )}
      </Button>
    </form>
  )
}

/* ─── Password Tab ────────────────────────────────────── */

function PasswordTab({
  isUpdatingPassword,
  showCurrentPassword,
  showNewPassword,
  showConfirmPassword,
  setShowCurrentPassword,
  setShowNewPassword,
  setShowConfirmPassword,
  t,
  onSubmit,
}: {
  isUpdatingPassword: boolean
  showCurrentPassword: boolean
  showNewPassword: boolean
  showConfirmPassword: boolean
  setShowCurrentPassword: (v: boolean) => void
  setShowNewPassword: (v: boolean) => void
  setShowConfirmPassword: (v: boolean) => void
  t: (key: string) => string
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void
}) {
  return (
    <form onSubmit={onSubmit} className="max-w-lg space-y-6">
      <fieldset className="space-y-3">
        <legend className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-text-quaternary uppercase">
          <KeyRound className="size-3.5" />
          {t('changePassword')}
        </legend>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="currentPassword" className="text-xs">
              {t('currentPassword')}
            </Label>
            <div className="relative">
              <Input
                id="currentPassword"
                name="currentPassword"
                type={showCurrentPassword ? 'text' : 'password'}
                placeholder={t('currentPasswordPlaceholder')}
                required
                disabled={isUpdatingPassword}
                className="h-9 pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                className="absolute top-1/2 right-2 -translate-y-1/2"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                tabIndex={-1}
              >
                {showCurrentPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </Button>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="newPassword" className="text-xs">
              {t('newPassword')}
            </Label>
            <div className="relative">
              <Input
                id="newPassword"
                name="newPassword"
                type={showNewPassword ? 'text' : 'password'}
                placeholder={t('newPasswordPlaceholder')}
                required
                disabled={isUpdatingPassword}
                className="h-9 pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                className="absolute top-1/2 right-2 -translate-y-1/2"
                onClick={() => setShowNewPassword(!showNewPassword)}
                tabIndex={-1}
              >
                {showNewPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </Button>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="confirmNewPassword" className="text-xs">
              {t('confirmNewPassword')}
            </Label>
            <div className="relative">
              <Input
                id="confirmNewPassword"
                name="confirmNewPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder={t('confirmNewPasswordPlaceholder')}
                required
                disabled={isUpdatingPassword}
                className="h-9 pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                className="absolute top-1/2 right-2 -translate-y-1/2"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                tabIndex={-1}
              >
                {showConfirmPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </fieldset>

      <Button type="submit" disabled={isUpdatingPassword}>
        {isUpdatingPassword ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            {t('updatingPassword')}
          </>
        ) : (
          t('updatePassword')
        )}
      </Button>
    </form>
  )
}

/* ─── Appearance Tab ──────────────────────────────────── */

function AppearanceTab() {
  const t = useTranslations('auth.settings')
  const { theme, setTheme } = useTheme()
  const locale = useLocale() as Locale
  const pathname = usePathname()

  const themes = [
    {
      value: 'light',
      label: t('light'),
      icon: Sun,
      preview: 'bg-white border-gray-200',
      bar1: 'bg-gray-200',
      bar2: 'bg-gray-300',
      dot: 'bg-gray-200',
    },
    {
      value: 'dark',
      label: t('dark'),
      icon: Moon,
      preview: 'bg-gray-900 border-gray-700',
      bar1: 'bg-gray-700',
      bar2: 'bg-gray-600',
      dot: 'bg-gray-600',
    },
    {
      value: 'system',
      label: t('system'),
      icon: Computer,
      preview: 'bg-gradient-to-r from-white to-gray-900 border-gray-400',
      bar1: 'bg-gradient-to-r from-gray-200 to-gray-700',
      bar2: 'bg-gradient-to-r from-gray-300 to-gray-600',
      dot: 'bg-gradient-to-r from-gray-200 to-gray-600',
    },
  ] as const

  return (
    <div className="max-w-2xl space-y-8">
      {/* Theme */}
      <section>
        <h3 className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-text-quaternary uppercase">
          <Palette className="size-3.5" />
          {t('theme')}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">{t('themeDesc')}</p>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {themes.map((item) => {
            const active = theme === item.value
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setTheme(item.value)}
                className={cn(
                  'group relative flex flex-col items-center gap-2 rounded-xl border-2 p-3 transition-all',
                  active
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-border-hover'
                )}
              >
                <div
                  className={cn(
                    'flex w-full flex-col gap-2 rounded-lg border p-3',
                    item.preview
                  )}
                >
                  <div className={cn('h-2 w-3/4 rounded-full', item.bar1)} />
                  <div className="flex items-center gap-1.5">
                    <div className={cn('size-3 rounded-full', item.dot)} />
                    <div className={cn('h-2 flex-1 rounded-full', item.bar2)} />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className={cn('size-3 rounded-full', item.dot)} />
                    <div className={cn('h-2 flex-1 rounded-full', item.bar2)} />
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {active && <Check className="size-3.5 text-primary" />}
                  <span
                    className={cn(
                      'text-sm font-medium',
                      active ? 'text-primary' : 'text-muted-foreground'
                    )}
                  >
                    {item.label}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Language */}
      <section>
        <h3 className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-text-quaternary uppercase">
          <Globe className="size-3.5" />
          {t('language')}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          {t('languageDesc')}
        </p>

        <div className="mt-4 flex gap-2">
          {locales.map((l) => {
            const active = locale === l
            return (
              <button
                key={l}
                type="button"
                onClick={() => {
                  if (l !== locale) window.location.href = `/${l}${pathname}`
                }}
                className={cn(
                  'flex items-center gap-2 rounded-lg border-2 px-4 py-2.5 text-sm font-medium transition-all',
                  active
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-border text-muted-foreground hover:border-border-hover hover:text-foreground'
                )}
              >
                {active && <Check className="size-3.5" />}
                {localeLabels[l] ?? l.toUpperCase()}
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}

/* ─── Notifications Tab ───────────────────────────────── */

function NotificationsTab() {
  const t = useTranslations('auth.settings')

  const [prefs, setPrefs] = React.useState({
    email: true,
    push: true,
    course: true,
  })

  const toggle = (key: keyof typeof prefs) => {
    setPrefs((prev) => {
      const next = { ...prev, [key]: !prev[key] }
      toast.success(t('saved'))
      return next
    })
  }

  const items = [
    {
      key: 'email' as const,
      title: t('emailNotif'),
      desc: t('emailNotifDesc'),
    },
    { key: 'push' as const, title: t('pushNotif'), desc: t('pushNotifDesc') },
    {
      key: 'course' as const,
      title: t('courseNotif'),
      desc: t('courseNotifDesc'),
    },
  ]

  return (
    <div className="max-w-lg">
      <div className="divide-y divide-border rounded-xl border border-border">
        {items.map(({ key, title, desc }) => (
          <div
            key={key}
            className="flex items-center justify-between gap-4 px-4 py-3.5"
          >
            <div>
              <p className="text-sm font-medium text-foreground">{title}</p>
              <p className="text-xs text-muted-foreground">{desc}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={prefs[key]}
              onClick={() => toggle(key)}
              className={cn(
                'relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors',
                prefs[key] ? 'bg-primary' : 'bg-input'
              )}
            >
              <span
                className={cn(
                  'pointer-events-none inline-block size-4 rounded-full bg-white shadow-sm ring-0 transition-transform',
                  prefs[key]
                    ? 'translate-x-4.5 translate-y-0.5'
                    : 'translate-x-0.5 translate-y-0.5'
                )}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
