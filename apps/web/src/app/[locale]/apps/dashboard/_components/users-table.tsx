'use client'

import { api } from '@/src/lib/services/api'
import { UserRole, UserStatuses } from '@/src/types/models'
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@workspace/ui/components/table'
import { cn } from '@workspace/ui/lib/utils'
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import {
  Ban,
  Check,
  ChevronDown,
  Loader2,
  MoreHorizontal,
  Pause,
  Search,
  Shield,
  ShieldCheck,
  User,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import { parseAsInteger, parseAsString, useQueryState } from 'nuqs'
import { useCallback, useEffect, useState } from 'react'
import { toast } from 'sonner'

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
  meta: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

const ROLE_KEYS = {
  ADMIN: 'roleADMIN',
  INSTRUCTOR: 'roleINSTRUCTOR',
  STUDENT: 'roleSTUDENT',
} as const

const STATUS_KEYS = {
  ACTIVE: 'statusACTIVE',
  INACTIVE: 'statusINACTIVE',
  BANNED: 'statusBANNED',
} as const

const roleColors: Record<string, string> = {
  ADMIN: 'bg-rose-500/10 text-rose-400',
  INSTRUCTOR: 'bg-blue-500/10 text-blue-400',
  STUDENT: 'bg-emerald-500/10 text-emerald-400',
}

const roleDots: Record<string, string> = {
  ADMIN: 'bg-rose-400',
  INSTRUCTOR: 'bg-blue-400',
  STUDENT: 'bg-emerald-400',
}

const statusColors: Record<string, string> = {
  ACTIVE: 'bg-emerald-500/10 text-emerald-400',
  INACTIVE: 'bg-zinc-500/10 text-zinc-400',
  BANNED: 'bg-rose-500/10 text-rose-400',
}

const statusDots: Record<string, string> = {
  ACTIVE: 'bg-emerald-400',
  INACTIVE: 'bg-zinc-400',
  BANNED: 'bg-rose-400',
}

export function UsersTable({ token }: { token: string }) {
  const t = useTranslations('dashboard')

  const [data, setData] = useState<UserRow[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [search, setSearch] = useState('')

  const [page, setPage] = useQueryState(
    'up',
    parseAsInteger.withDefault(1).withOptions({ shallow: true, history: 'replace' }),
  )
  const [roleFilter, setRoleFilter] = useQueryState(
    'ur',
    parseAsString.withDefault('').withOptions({ shallow: true, history: 'replace' }),
  )
  const [statusFilter, setStatusFilter] = useQueryState(
    'us',
    parseAsString.withDefault('').withOptions({ shallow: true, history: 'replace' }),
  )

  const fetchUsers = useCallback(async () => {
    setIsLoading(true)
    const params = new URLSearchParams()
    params.set('page', page.toString())
    params.set('limit', '10')
    if (search) params.set('search', search)
    if (roleFilter) params.set('role', roleFilter)
    if (statusFilter) params.set('status', statusFilter)

    const res = await api.get<UsersResponse>(
      `/eace-learning/users?${params}`,
      { token },
    )
    if (res.success && res.data) {
      setData(res.data.users)
      setTotalPages(res.data.meta.totalPages)
      setTotal(res.data.meta.total)
    }
    setIsLoading(false)
  }, [token, page, search, roleFilter, statusFilter])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  // Debounce search
  const [searchInput, setSearchInput] = useState('')
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput)
      setPage(1)
    }, 400)
    return () => clearTimeout(timer)
  }, [searchInput])

  // Confirmation dialog state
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
    if (!confirmAction) return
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
        type === 'role'
          ? t('userRoleUpdated', { defaultValue: 'Role updated' })
          : t('userStatusUpdated', { defaultValue: 'Status updated' })
      )
      setConfirmOpen(false)
      fetchUsers()
    } else {
      toast.error(res.message?.[0] || 'Error')
    }
  }

  const columns: ColumnDef<UserRow>[] = [
    {
      accessorKey: 'username',
      header: t('user', { defaultValue: 'User' }),
      cell: ({ row }) => {
        const u = row.original
        const initials =
          (u.firstName?.[0] ?? '') + (u.lastName?.[0] ?? '')
        return (
          <div className="flex items-center gap-2.5">
            {u.avatar ? (
              <img
                src={u.avatar}
                alt={u.username}
                className="size-7 shrink-0 rounded-full object-cover"
              />
            ) : (
              <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-[11px] font-bold text-blue-400">
                {initials || u.username[0]?.toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">
                {u.firstName} {u.lastName}
              </p>
              <p className="truncate text-[11px] text-text-tertiary">
                {u.email}
              </p>
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: 'role',
      header: t('role', { defaultValue: 'Role' }),
      cell: ({ row }) => {
        const role = row.getValue('role') as string
        return (
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-semibold',
              roleColors[role] ?? 'bg-secondary text-muted-foreground',
            )}
          >
            <span
              className={cn(
                'size-1.5 rounded-full',
                roleDots[role] ?? 'bg-muted-foreground',
              )}
            />
            {t(ROLE_KEYS[role as keyof typeof ROLE_KEYS] ?? 'roleSTUDENT', { defaultValue: role })}
          </span>
        )
      },
    },
    {
      accessorKey: 'status',
      header: t('status'),
      cell: ({ row }) => {
        const status = row.getValue('status') as string
        return (
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-semibold',
              statusColors[status] ?? 'bg-secondary text-muted-foreground',
            )}
          >
            <span
              className={cn(
                'size-1.5 rounded-full',
                statusDots[status] ?? 'bg-muted-foreground',
              )}
            />
            {t(STATUS_KEYS[status as keyof typeof STATUS_KEYS] ?? 'statusACTIVE', { defaultValue: status })}
          </span>
        )
      },
    },
    {
      accessorKey: 'createdAt',
      header: t('enrolledAt', { defaultValue: 'Joined' }),
      cell: ({ row }) => (
        <span className="text-xs tabular-nums text-muted-foreground">
          {new Date(row.getValue('createdAt')).toLocaleDateString()}
        </span>
      ),
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const u = row.original
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="size-8 p-0">
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuLabel className="text-[11px] uppercase tracking-wider text-muted-foreground">
                {t('changeRole', { defaultValue: 'Change role' })}
              </DropdownMenuLabel>
              {Object.values(UserRole).map((role) => {
                const isActive = u.role === role
                return (
                  <DropdownMenuItem
                    key={role}
                    disabled={isActive}
                    onClick={() =>
                      openConfirmDialog(
                        'role',
                        u.globalId,
                        role,
                        `${u.firstName} ${u.lastName}`
                      )
                    }
                    className="flex items-center justify-between"
                  >
                    <span className="flex items-center gap-2">
                      {role === UserRole.ADMIN ? (
                        <ShieldCheck className="size-4 text-rose-400" />
                      ) : role === UserRole.INSTRUCTOR ? (
                        <Shield className="size-4 text-blue-400" />
                      ) : (
                        <User className="size-4 text-emerald-400" />
                      )}
                      {t(ROLE_KEYS[role as keyof typeof ROLE_KEYS] ?? 'roleSTUDENT', { defaultValue: role })}
                    </span>
                    {isActive && (
                      <Check className="size-3.5 text-muted-foreground" />
                    )}
                  </DropdownMenuItem>
                )
              })}
              <DropdownMenuSeparator />
              <DropdownMenuLabel className="text-[11px] uppercase tracking-wider text-muted-foreground">
                {t('changeStatus', { defaultValue: 'Change status' })}
              </DropdownMenuLabel>
              {Object.values(UserStatuses).map((status) => {
                const isActive = u.status === status
                const StatusIcon =
                  status === UserStatuses.ACTIVE
                    ? Check
                    : status === UserStatuses.BANNED
                      ? Ban
                      : Pause
                const statusIconColor =
                  status === UserStatuses.ACTIVE
                    ? 'text-emerald-400'
                    : status === UserStatuses.BANNED
                      ? 'text-rose-400'
                      : 'text-zinc-400'
                return (
                  <DropdownMenuItem
                    key={status}
                    disabled={isActive}
                    onClick={() =>
                      openConfirmDialog(
                        'status',
                        u.globalId,
                        status,
                        `${u.firstName} ${u.lastName}`
                      )
                    }
                    className={cn(
                      'flex items-center justify-between',
                      status === UserStatuses.BANNED &&
                        'text-destructive focus:text-destructive',
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <StatusIcon className={cn('size-4', statusIconColor)} />
                      {t(STATUS_KEYS[status as keyof typeof STATUS_KEYS] ?? 'statusACTIVE', { defaultValue: status })}
                    </span>
                    {isActive && (
                      <Check className="size-3.5 text-muted-foreground" />
                    )}
                  </DropdownMenuItem>
                )
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    pageCount: totalPages,
  })

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center gap-2 px-5 py-3">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-text-tertiary" />
          <Input
            placeholder={t('searchUsers', { defaultValue: 'Search users...' })}
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="h-8 w-56 pl-8 text-sm"
          />
        </div>
        {/* Role filter */}
        <div className="flex gap-1">
          {['', ...Object.values(UserRole)].map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => {
                setRoleFilter(role)
                setPage(1)
              }}
              className={cn(
                'h-7 rounded-md px-2.5 text-[11px] font-medium transition-colors',
                roleFilter === role
                  ? 'bg-accent text-foreground'
                  : 'text-text-tertiary hover:bg-accent hover:text-muted-foreground',
              )}
            >
              {role ? t(ROLE_KEYS[role as keyof typeof ROLE_KEYS] ?? 'roleSTUDENT', { defaultValue: role }) : t('allRoles', { defaultValue: 'All' })}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="hover:bg-transparent">
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className="px-5 text-[11px] uppercase tracking-wider text-text-quaternary"
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <>
              {Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  {columns.map((_, j) => (
                    <TableCell key={j} className="px-5 py-3">
                      <div className="h-4 animate-pulse rounded bg-muted" />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </>
          ) : table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className="px-5 py-3">
                    {flexRender(
                      cell.column.columnDef.cell,
                      cell.getContext(),
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                className="h-24 text-center text-muted-foreground"
              >
                {t('noData')}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {/* Pagination */}
      <div className="flex items-center justify-between border-t border-border px-5 py-3">
        <span className="text-[11px] text-text-tertiary">
          {total} {t('totalUsers').toLowerCase()}
        </span>
        <div className="flex gap-1.5">
          <Button
            variant="outline"
            size="sm"
            className="h-7 text-xs"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
          >
            {t('prev', { defaultValue: 'Previous' })}
          </Button>
          <span className="flex h-7 items-center px-2 text-[11px] tabular-nums text-text-tertiary">
            {page} / {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            className="h-7 text-xs"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages}
          >
            {t('next', { defaultValue: 'Next' })}
          </Button>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>
              {confirmAction?.type === 'role'
                ? t('changeRole', { defaultValue: 'Change role' })
                : t('changeStatus', { defaultValue: 'Change status' })}
            </DialogTitle>
            <DialogDescription>
              {confirmAction?.type === 'role'
                ? t('confirmRoleChange', {
                    defaultValue: `Change {name}'s role to {value}?`,
                    name: confirmAction?.userName ?? '',
                    value: t(
                      ROLE_KEYS[confirmAction?.value as keyof typeof ROLE_KEYS] ?? 'roleSTUDENT',
                      { defaultValue: confirmAction?.value ?? '' }
                    ),
                  })
                : t('confirmStatusChange', {
                    defaultValue: `Change {name}'s status to {value}?`,
                    name: confirmAction?.userName ?? '',
                    value: t(
                      STATUS_KEYS[confirmAction?.value as keyof typeof STATUS_KEYS] ?? 'statusACTIVE',
                      { defaultValue: confirmAction?.value ?? '' }
                    ),
                  })}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4">
            <Button
              variant="outline"
              onClick={() => setConfirmOpen(false)}
              disabled={isConfirming}
            >
              {t('cancel', { defaultValue: 'Cancel' })}
            </Button>
            <Button
              variant={
                confirmAction?.type === 'status' &&
                confirmAction?.value === UserStatuses.BANNED
                  ? 'destructive'
                  : 'default'
              }
              onClick={handleConfirm}
              disabled={isConfirming}
            >
              {isConfirming ? (
                <Loader2 className="mr-1.5 size-3.5 animate-spin" />
              ) : null}
              {t('confirm', { defaultValue: 'Confirm' })}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
