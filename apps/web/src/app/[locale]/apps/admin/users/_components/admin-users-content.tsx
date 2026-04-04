'use client'

import { api } from '@/src/lib/services/api'
import { UserRole, UserStatuses } from '@/src/types/models'
import { Avatar, AvatarFallback, AvatarImage } from '@workspace/ui/components/avatar'
import { Button } from '@workspace/ui/components/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@workspace/ui/components/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@workspace/ui/components/dropdown-menu'
import { Input } from '@workspace/ui/components/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@workspace/ui/components/select'
import { cn } from '@workspace/ui/lib/utils'
import {
  Ban,
  Check,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Loader2,
  MoreHorizontal,
  Pause,
  Search,
  Shield,
  ShieldCheck,
  User,
  UserPlus,
  Users,
  X,
} from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'

/* ─── Types ───────────────────────────────────────────────── */

interface UserRow {
  globalId: string
  username: string
  email: string
  firstName: string
  lastName: string
  avatar: string | null
  role: string
  status: string
  createdAt: string
}

interface UsersResponse {
  users: UserRow[]
  meta: { page: number; limit: number; total: number; totalPages: number }
}

/* ─── Style maps ──────────────────────────────────────────── */

const roleConfig: Record<
  string,
  { bg: string; text: string; dot: string; avatarBg: string; icon: typeof User }
> = {
  ADMIN: {
    bg: 'bg-rose-500/10',
    text: 'text-rose-400',
    dot: 'bg-rose-400',
    avatarBg: 'bg-rose-500/10 text-rose-400',
    icon: ShieldCheck,
  },
  INSTRUCTOR: {
    bg: 'bg-blue-500/10',
    text: 'text-blue-400',
    dot: 'bg-blue-400',
    avatarBg: 'bg-blue-500/10 text-blue-400',
    icon: Shield,
  },
  STUDENT: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    dot: 'bg-emerald-400',
    avatarBg: 'bg-emerald-500/10 text-emerald-400',
    icon: GraduationCap,
  },
}

const statusConfig: Record<
  string,
  { bg: string; text: string; dot: string; ring: string }
> = {
  ACTIVE: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    dot: 'bg-emerald-400',
    ring: 'ring-emerald-500/20',
  },
  INACTIVE: {
    bg: 'bg-zinc-500/10',
    text: 'text-zinc-400',
    dot: 'bg-zinc-400',
    ring: 'ring-zinc-500/20',
  },
  BANNED: {
    bg: 'bg-rose-500/10',
    text: 'text-rose-400',
    dot: 'bg-rose-400',
    ring: 'ring-rose-500/20',
  },
}

/* ─── Stat Card ───────────────────────────────────────────── */

function StatCard({
  label,
  value,
  icon: Icon,
  color,
}: {
  label: string
  value: number
  icon: React.ComponentType<{ className?: string }>
  color: string
}) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-4 transition-colors hover:border-border-hover">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-text-quaternary">
            {label}
          </p>
          <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">
            {value.toLocaleString()}
          </p>
        </div>
        <div
          className={cn(
            'flex size-10 items-center justify-center rounded-xl',
            color
          )}
        >
          <Icon className="size-5" />
        </div>
      </div>
      <div className="absolute -right-3 -bottom-3 opacity-[0.03]">
        <Icon className="size-20" />
      </div>
    </div>
  )
}

/* ─── Filter chip ─────────────────────────────────────────── */

function FilterChip({
  active,
  label,
  dot,
  onClick,
}: {
  active: boolean
  label: string
  dot?: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex h-7 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-all',
        active
          ? 'bg-foreground text-background shadow-sm'
          : 'bg-secondary text-muted-foreground hover:bg-accent hover:text-foreground'
      )}
    >
      {dot && !active && (
        <span className={cn('size-1.5 rounded-full', dot)} />
      )}
      {label}
    </button>
  )
}

/* ═══════════════════════════════════════════════════════════ */
/* ─── Main Component ──────────────────────────────────────── */
/* ═══════════════════════════════════════════════════════════ */

export function AdminUsersContent({ embedded = false }: { embedded?: boolean }) {
  const t = useTranslations('dashboard')
  const tr = useTranslations('auth.roles')
  const ts = useTranslations('auth.statuses')
  const { data: session } = useSession()
  const token = session?.user?.accessToken

  /* ── Data state ─────────────────────────────────────────── */
  const [data, setData] = useState<UserRow[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  /* ── Stats by role ──────────────────────────────────────── */
  const [stats, setStats] = useState({ students: 0, instructors: 0, admins: 0 })

  const fetchStats = useCallback(async () => {
    if (!token) return
    const [sRes, iRes, aRes] = await Promise.all([
      api.get<UsersResponse>('/eace-learning/users?limit=1&role=STUDENT', {
        token,
      }),
      api.get<UsersResponse>('/eace-learning/users?limit=1&role=INSTRUCTOR', {
        token,
      }),
      api.get<UsersResponse>('/eace-learning/users?limit=1&role=ADMIN', {
        token,
      }),
    ])
    setStats({
      students: sRes.data?.meta.total ?? 0,
      instructors: iRes.data?.meta.total ?? 0,
      admins: aRes.data?.meta.total ?? 0,
    })
  }, [token])

  useEffect(() => {
    fetchStats()
  }, [fetchStats])

  /* ── Fetch users ────────────────────────────────────────── */
  const fetchUsers = useCallback(async () => {
    if (!token) return
    setIsLoading(true)
    const params = new URLSearchParams()
    params.set('page', page.toString())
    params.set('limit', limit.toString())
    if (search) params.set('search', search)
    if (roleFilter) params.set('role', roleFilter)
    if (statusFilter) params.set('status', statusFilter)

    const res = await api.get<UsersResponse>(
      `/eace-learning/users?${params}`,
      { token }
    )
    if (res.success && res.data) {
      setData(res.data.users)
      setTotalPages(res.data.meta.totalPages)
      setTotal(res.data.meta.total)
    }
    setIsLoading(false)
  }, [token, page, limit, search, roleFilter, statusFilter])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput)
      setPage(1)
    }, 400)
    return () => clearTimeout(timer)
  }, [searchInput])

  /* ── Confirm dialog ─────────────────────────────────────── */
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [confirmAction, setConfirmAction] = useState<{
    type: 'role' | 'status'
    globalId: string
    value: string
    userName: string
  } | null>(null)
  const [isConfirming, setIsConfirming] = useState(false)

  const openConfirmDialog = (
    type: 'role' | 'status',
    globalId: string,
    value: string,
    userName: string
  ) => {
    setConfirmAction({ type, globalId, value, userName })
    setConfirmOpen(true)
  }

  const handleConfirm = async () => {
    if (!confirmAction || !token) return
    setIsConfirming(true)
    const { type, globalId, value } = confirmAction
    const endpoint =
      type === 'role'
        ? `/eace-learning/users/${globalId}/role`
        : `/eace-learning/users/${globalId}/status`
    const body = type === 'role' ? { role: value } : { status: value }

    const res = await api.patch(endpoint, body, { token })
    setIsConfirming(false)

    if (res.success) {
      toast.success(
        type === 'role' ? t('userRoleUpdated') : t('userStatusUpdated')
      )
      setConfirmOpen(false)
      fetchUsers()
      fetchStats()
    } else {
      toast.error(res.message?.[0] || 'Error')
    }
  }

  /* ── Derived ────────────────────────────────────────────── */
  const startIndex = (page - 1) * limit + 1
  const endIndex = Math.min(page * limit, total)
  const hasActiveFilters = roleFilter || statusFilter || search
  const totalAll = stats.students + stats.instructors + stats.admins

  const clearFilters = () => {
    setRoleFilter('')
    setStatusFilter('')
    setSearchInput('')
    setSearch('')
    setPage(1)
  }

  /* ── Page numbers ───────────────────────────────────────── */
  const pageNumbers = useMemo(() => {
    const pages: (number | 'ellipsis')[] = []
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      pages.push(1)
      if (page > 3) pages.push('ellipsis')
      for (
        let i = Math.max(2, page - 1);
        i <= Math.min(totalPages - 1, page + 1);
        i++
      ) {
        pages.push(i)
      }
      if (page < totalPages - 2) pages.push('ellipsis')
      pages.push(totalPages)
    }
    return pages
  }, [page, totalPages])

  /* ═══════════════════════════════════════════════════════════ */
  /* ─── Render ────────────────────────────────────────────── */
  /* ═══════════════════════════════════════════════════════════ */

  return (
    <div className={embedded ? '' : 'px-6 py-6 lg:px-12'}>
      {!embedded && (
        <>
          {/* ── Header ──────────────────────────────────────────── */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                <Users className="size-5 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">
                  {t('userManagement')}
                </h1>
                <p className="mt-0.5 text-xs text-text-tertiary">
                  {t('totalUsers')}: {totalAll.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ── Stat cards ──────────────────────────────────────── */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t('totalUsers')}
          value={totalAll}
          icon={Users}
          color="bg-primary/10 text-primary"
        />
        <StatCard
          label={tr('STUDENT')}
          value={stats.students}
          icon={GraduationCap}
          color="bg-emerald-500/10 text-emerald-400"
        />
        <StatCard
          label={tr('INSTRUCTOR')}
          value={stats.instructors}
          icon={Shield}
          color="bg-blue-500/10 text-blue-400"
        />
        <StatCard
          label={tr('ADMIN')}
          value={stats.admins}
          icon={ShieldCheck}
          color="bg-rose-500/10 text-rose-400"
        />
      </div>

      {/* ── Table card ──────────────────────────────────────── */}
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-border px-5 py-4">
          {/* Search row */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-60 flex-1">
              <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-quaternary" />
              <Input
                placeholder={t('searchUsers')}
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="h-9 pl-9 text-sm"
              />
            </div>
            <Select
              value={statusFilter || 'ALL'}
              onValueChange={(value) => {
                setStatusFilter(value === 'ALL' ? '' : value)
                setPage(1)
              }}
            >
              <SelectTrigger className="h-9 w-44 text-sm">
                <SelectValue placeholder={t('status')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">{t('allRoles')}</SelectItem>
                {Object.values(UserStatuses).map((status) => (
                  <SelectItem key={status} value={status}>
                    <span className="flex items-center gap-2">
                      <span
                        className={cn(
                          'size-1.5 rounded-full',
                          statusConfig[status]?.dot
                        )}
                      />
                      {ts(status as 'ACTIVE' | 'INACTIVE' | 'BANNED')}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                className="h-9 gap-1.5 text-xs text-muted-foreground"
                onClick={clearFilters}
              >
                <X className="size-3.5" />
                {t('cancel')}
              </Button>
            )}
          </div>

          {/* Role filter chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <FilterChip
              active={roleFilter === ''}
              label={t('allRoles')}
              onClick={() => {
                setRoleFilter('')
                setPage(1)
              }}
            />
            {Object.values(UserRole).map((role) => {
              const cfg = roleConfig[role]
              return (
                <FilterChip
                  key={role}
                  active={roleFilter === role}
                  label={tr(role as 'STUDENT' | 'INSTRUCTOR' | 'ADMIN')}
                  dot={cfg?.dot}
                  onClick={() => {
                    setRoleFilter(roleFilter === role ? '' : role)
                    setPage(1)
                  }}
                />
              )
            })}
          </div>
        </div>

        {/* ── Table ───────────────────────────────────────────── */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="w-12 px-5 py-2.5 text-left text-[11px] font-medium uppercase tracking-wider text-text-quaternary">
                  #
                </th>
                <th className="px-5 py-2.5 text-left text-[11px] font-medium uppercase tracking-wider text-text-quaternary">
                  {t('user')}
                </th>
                <th className="px-5 py-2.5 text-left text-[11px] font-medium uppercase tracking-wider text-text-quaternary">
                  {t('role')}
                </th>
                <th className="px-5 py-2.5 text-left text-[11px] font-medium uppercase tracking-wider text-text-quaternary">
                  {t('status')}
                </th>
                <th className="px-5 py-2.5 text-left text-[11px] font-medium uppercase tracking-wider text-text-quaternary">
                  {t('createdAt')}
                </th>
                <th className="w-12 px-5 py-2.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="h-80">
                    <div className="flex flex-col items-center justify-center gap-3">
                      <div className="relative">
                        <div className="size-10 animate-spin rounded-full border-2 border-border border-t-primary" />
                      </div>
                      <span className="text-xs text-text-tertiary">
                        Loading...
                      </span>
                    </div>
                  </td>
                </tr>
              ) : data.length > 0 ? (
                data.map((user, index) => {
                  const cfg = roleConfig[user.role]
                  const sCfg = statusConfig[user.status]
                  return (
                    <tr
                      key={user.globalId}
                      className="group transition-colors hover:bg-accent/50"
                    >
                      {/* # */}
                      <td className="px-5 py-3.5 text-xs tabular-nums text-text-quaternary">
                        {startIndex + index}
                      </td>

                      {/* User */}
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <Avatar className="size-9 ring-2 ring-border">
                              {user.avatar && <AvatarImage src={user.avatar} alt={user.username} />}
                              <AvatarFallback
                                className={cn(
                                  'text-[11px] font-bold',
                                  cfg?.avatarBg ??
                                    'bg-secondary text-muted-foreground'
                                )}
                              >
                                {(user.firstName?.[0] ?? '') +
                                  (user.lastName?.[0] ?? '') ||
                                  user.username[0]?.toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            {/* Online indicator based on status */}
                            <span
                              className={cn(
                                'absolute -right-0.5 -bottom-0.5 size-3 rounded-full ring-2 ring-card',
                                user.status === 'ACTIVE'
                                  ? 'bg-emerald-400'
                                  : user.status === 'BANNED'
                                    ? 'bg-rose-400'
                                    : 'bg-zinc-400'
                              )}
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-foreground">
                              {user.firstName} {user.lastName}
                            </p>
                            <p className="truncate text-[11px] text-text-tertiary">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Role */}
                      <td className="px-5 py-3.5">
                        <span
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold',
                            cfg?.bg ?? 'bg-secondary',
                            cfg?.text ?? 'text-muted-foreground'
                          )}
                        >
                          {cfg?.icon && (
                            <cfg.icon className="size-3" />
                          )}
                          {tr(
                            user.role as 'STUDENT' | 'INSTRUCTOR' | 'ADMIN'
                          )}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-5 py-3.5">
                        <span
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold',
                            sCfg?.bg ?? 'bg-secondary',
                            sCfg?.text ?? 'text-muted-foreground'
                          )}
                        >
                          <span
                            className={cn(
                              'size-1.5 rounded-full',
                              sCfg?.dot ?? 'bg-muted-foreground'
                            )}
                          />
                          {ts(
                            user.status as 'ACTIVE' | 'INACTIVE' | 'BANNED'
                          )}
                        </span>
                      </td>

                      {/* Date */}
                      <td className="px-5 py-3.5">
                        <span className="text-xs tabular-nums text-muted-foreground">
                          {new Date(user.createdAt).toLocaleDateString(
                            undefined,
                            {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            }
                          )}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-3.5">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              className="size-8 rounded-lg p-0 opacity-0 transition-all group-hover:opacity-100 data-[state=open]:opacity-100"
                            >
                              <MoreHorizontal className="size-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-52">
                            {/* User header in dropdown */}
                            <div className="flex items-center gap-2.5 px-2 py-1.5">
                              <Avatar className="size-7">
                                {user.avatar && <AvatarImage src={user.avatar} alt={user.username} />}
                                <AvatarFallback
                                  className={cn(
                                    'text-[10px] font-bold',
                                    cfg?.avatarBg
                                  )}
                                >
                                  {(user.firstName?.[0] ?? '') +
                                    (user.lastName?.[0] ?? '')}
                                </AvatarFallback>
                              </Avatar>
                              <div className="min-w-0">
                                <p className="truncate text-xs font-medium">
                                  {user.firstName} {user.lastName}
                                </p>
                                <p className="truncate text-[10px] text-muted-foreground">
                                  @{user.username}
                                </p>
                              </div>
                            </div>
                            <DropdownMenuSeparator />
                            <DropdownMenuLabel className="text-[10px] uppercase tracking-wider text-text-quaternary">
                              {t('changeRole')}
                            </DropdownMenuLabel>
                            {Object.values(UserRole).map((role) => {
                              const isActive = user.role === role
                              const rCfg = roleConfig[role]
                              return (
                                <DropdownMenuItem
                                  key={role}
                                  disabled={isActive}
                                  onClick={() =>
                                    openConfirmDialog(
                                      'role',
                                      user.globalId,
                                      role,
                                      `${user.firstName} ${user.lastName}`
                                    )
                                  }
                                  className="flex items-center justify-between"
                                >
                                  <span className="flex items-center gap-2">
                                    {rCfg?.icon && (
                                      <rCfg.icon
                                        className={cn('size-4', rCfg.text)}
                                      />
                                    )}
                                    {tr(
                                      role as
                                        | 'STUDENT'
                                        | 'INSTRUCTOR'
                                        | 'ADMIN'
                                    )}
                                  </span>
                                  {isActive && (
                                    <Check className="size-3.5 text-primary" />
                                  )}
                                </DropdownMenuItem>
                              )
                            })}
                            <DropdownMenuSeparator />
                            <DropdownMenuLabel className="text-[10px] uppercase tracking-wider text-text-quaternary">
                              {t('changeStatus')}
                            </DropdownMenuLabel>
                            {Object.values(UserStatuses).map((status) => {
                              const isActive = user.status === status
                              const StatusIcon =
                                status === UserStatuses.ACTIVE
                                  ? Check
                                  : status === UserStatuses.BANNED
                                    ? Ban
                                    : Pause
                              return (
                                <DropdownMenuItem
                                  key={status}
                                  disabled={isActive}
                                  onClick={() =>
                                    openConfirmDialog(
                                      'status',
                                      user.globalId,
                                      status,
                                      `${user.firstName} ${user.lastName}`
                                    )
                                  }
                                  className={cn(
                                    'flex items-center justify-between',
                                    status === UserStatuses.BANNED &&
                                      'text-destructive focus:text-destructive'
                                  )}
                                >
                                  <span className="flex items-center gap-2">
                                    <StatusIcon
                                      className={cn(
                                        'size-4',
                                        statusConfig[status]?.text
                                      )}
                                    />
                                    {ts(
                                      status as
                                        | 'ACTIVE'
                                        | 'INACTIVE'
                                        | 'BANNED'
                                    )}
                                  </span>
                                  {isActive && (
                                    <Check className="size-3.5 text-primary" />
                                  )}
                                </DropdownMenuItem>
                              )
                            })}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan={6} className="h-80">
                    <div className="flex flex-col items-center justify-center gap-3">
                      <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary">
                        <Users className="size-6 text-text-quaternary" />
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium text-muted-foreground">
                          {t('noData')}
                        </p>
                        {hasActiveFilters && (
                          <button
                            type="button"
                            onClick={clearFilters}
                            className="mt-1 text-xs text-primary hover:underline"
                          >
                            {t('cancel')}
                          </button>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ── Pagination ────────────────────────────────────── */}
        <div className="flex items-center justify-between border-t border-border bg-secondary/30 px-5 py-3">
          <div className="flex items-center gap-3">
            <span className="text-[11px] text-text-tertiary">
              {total > 0 ? (
                <>
                  <span className="font-medium text-foreground">
                    {startIndex}-{endIndex}
                  </span>{' '}
                  / {total}
                </>
              ) : (
                `0 ${t('totalUsers').toLowerCase()}`
              )}
            </span>
            <Select
              value={limit.toString()}
              onValueChange={(value) => {
                setLimit(Number(value))
                setPage(1)
              }}
            >
              <SelectTrigger className="h-7 w-18 border-none bg-transparent text-xs shadow-none">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[10, 20, 50].map((n) => (
                  <SelectItem key={n} value={n.toString()}>
                    {n} / page
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="size-7"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
            >
              <ChevronLeft className="size-4" />
            </Button>
            {pageNumbers.map((p, i) =>
              p === 'ellipsis' ? (
                <span
                  key={`e-${i}`}
                  className="flex size-7 items-center justify-center text-xs text-text-quaternary"
                >
                  ...
                </span>
              ) : (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  className={cn(
                    'flex size-7 items-center justify-center rounded-md text-xs font-medium tabular-nums transition-colors',
                    page === p
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                  )}
                >
                  {p}
                </button>
              )
            )}
            <Button
              variant="ghost"
              size="icon"
              className="size-7"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* ── Confirmation Dialog ────────────────────────────── */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <div
              className={cn(
                'mx-auto mb-3 flex size-12 items-center justify-center rounded-full',
                confirmAction?.type === 'status' &&
                  confirmAction?.value === UserStatuses.BANNED
                  ? 'bg-destructive/10'
                  : 'bg-primary/10'
              )}
            >
              {confirmAction?.type === 'role' ? (
                <Shield
                  className={cn(
                    'size-5',
                    confirmAction?.value === UserRole.ADMIN
                      ? 'text-rose-400'
                      : confirmAction?.value === UserRole.INSTRUCTOR
                        ? 'text-blue-400'
                        : 'text-emerald-400'
                  )}
                />
              ) : confirmAction?.value === UserStatuses.BANNED ? (
                <Ban className="size-5 text-destructive" />
              ) : confirmAction?.value === UserStatuses.ACTIVE ? (
                <Check className="size-5 text-emerald-400" />
              ) : (
                <Pause className="size-5 text-zinc-400" />
              )}
            </div>
            <DialogTitle className="text-center">
              {confirmAction?.type === 'role'
                ? t('changeRole')
                : t('changeStatus')}
            </DialogTitle>
            <DialogDescription className="text-center">
              {confirmAction?.type === 'role'
                ? t('confirmRoleChange', {
                    defaultValue: `Change {name}'s role to {value}?`,
                    name: confirmAction?.userName ?? '',
                    value: tr(
                      (confirmAction?.value ?? 'STUDENT') as
                        | 'STUDENT'
                        | 'INSTRUCTOR'
                        | 'ADMIN'
                    ),
                  })
                : t('confirmStatusChange', {
                    defaultValue: `Change {name}'s status to {value}?`,
                    name: confirmAction?.userName ?? '',
                    value: ts(
                      (confirmAction?.value ?? 'ACTIVE') as
                        | 'ACTIVE'
                        | 'INACTIVE'
                        | 'BANNED'
                    ),
                  })}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4 gap-2 sm:gap-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setConfirmOpen(false)}
              disabled={isConfirming}
            >
              {t('cancel')}
            </Button>
            <Button
              className="flex-1"
              variant={
                confirmAction?.type === 'status' &&
                confirmAction?.value === UserStatuses.BANNED
                  ? 'destructive'
                  : 'default'
              }
              onClick={handleConfirm}
              disabled={isConfirming}
            >
              {isConfirming && (
                <Loader2 className="mr-1.5 size-3.5 animate-spin" />
              )}
              {t('confirm')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
