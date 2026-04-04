'use client'

import { MY_COURSES_MANAGE_ROUTE } from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n'
import type { IInstructorDashboardResponseDto } from '@/src/types/models'
import { Button } from '@workspace/ui/components/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type SortingState,
  useReactTable,
} from '@tanstack/react-table'
import {
  ArrowUpDown,
  BookOpen,
  ExternalLink,
  MoreHorizontal,
  Search,
  Settings,
  Star,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import { parseAsString, useQueryState } from 'nuqs'
import { useEffect, useState } from 'react'

type Course = IInstructorDashboardResponseDto['courses'][number]

function StatusBadge({ status }: { status: string }) {
  const tc = useTranslations('courses')
  const dotColor =
    status === 'PUBLISHED'
      ? 'bg-emerald-400'
      : status === 'DRAFT'
        ? 'bg-amber-400'
        : 'bg-zinc-400'
  const bgColor =
    status === 'PUBLISHED'
      ? 'bg-emerald-500/10 text-emerald-400'
      : status === 'DRAFT'
        ? 'bg-amber-500/10 text-amber-400'
        : 'bg-zinc-500/10 text-zinc-400'
  const label = tc(`status.${status.toLowerCase() as 'draft' | 'published' | 'archived'}`)

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-semibold',
        bgColor,
      )}
    >
      <span className={cn('size-1.5 rounded-full', dotColor)} />
      {label}
    </span>
  )
}

export function CoursesTable({ data }: { data: Course[] }) {
  const t = useTranslations('dashboard')
  const tc = useTranslations('courses')

  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [statusParam, setStatusParam] = useQueryState(
    'cs',
    parseAsString.withDefault('').withOptions({ shallow: true, history: 'replace' }),
  )

  const maxEnrollments = Math.max(...data.map((c) => c.totalEnrollments), 1)

  const columns: ColumnDef<Course>[] = [
    {
      accessorKey: 'title',
      header: ({ column }) => (
        <Button
          variant="ghost"
          size="sm"
          className="-ml-3 h-8 text-[11px] uppercase tracking-wider"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          {t('course')}
          <ArrowUpDown className="ml-1 size-3" />
        </Button>
      ),
      cell: ({ row }) => (
        <Link
          href={MY_COURSES_MANAGE_ROUTE(row.original.slug)}
          className="flex items-center gap-2.5 font-medium text-foreground transition-colors hover:text-primary"
        >
          <div className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-secondary">
            {row.original.thumbnail ? (
              <img
                src={row.original.thumbnail}
                alt=""
                className="size-full object-cover"
              />
            ) : (
              <BookOpen className="size-4 text-muted-foreground" />
            )}
          </div>
          {row.getValue('title')}
        </Link>
      ),
    },
    {
      accessorKey: 'status',
      header: t('status'),
      cell: ({ row }) => <StatusBadge status={row.getValue('status')} />,
      filterFn: (row, id, value) => value === row.getValue(id),
    },
    {
      accessorKey: 'totalEnrollments',
      header: ({ column }) => (
        <Button
          variant="ghost"
          size="sm"
          className="-ml-3 h-8 text-[11px] uppercase tracking-wider"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          {t('enrollments')}
          <ArrowUpDown className="ml-1 size-3" />
        </Button>
      ),
      cell: ({ row }) => {
        const val = row.getValue('totalEnrollments') as number
        const pct = Math.round((val / maxEnrollments) * 100)
        return (
          <div className="flex items-center gap-2.5">
            <span className="w-6 tabular-nums text-foreground">{val}</span>
            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-blue-500/60"
                style={{ width: `${Math.max(pct, 4)}%` }}
              />
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: 'averageRating',
      header: ({ column }) => (
        <Button
          variant="ghost"
          size="sm"
          className="-ml-3 h-8 text-[11px] uppercase tracking-wider"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          {t('averageRating')}
          <ArrowUpDown className="ml-1 size-3" />
        </Button>
      ),
      cell: ({ row }) => {
        const val = row.getValue('averageRating') as number
        return val > 0 ? (
          <div className="flex items-center gap-1">
            <Star className="size-3.5 fill-yellow-400 text-yellow-400" />
            <span className="tabular-nums font-medium text-foreground">
              {val}
            </span>
          </div>
        ) : (
          <span className="text-text-quaternary">-</span>
        )
      },
    },
    {
      accessorKey: 'totalReviews',
      header: t('reviews'),
      cell: ({ row }) => (
        <span className="tabular-nums text-muted-foreground">
          {row.getValue('totalReviews')}
        </span>
      ),
    },
    {
      id: 'actions',
      enableHiding: false,
      cell: ({ row }) => {
        const course = row.original
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="size-8 p-0">
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem asChild>
                <Link href={MY_COURSES_MANAGE_ROUTE(course.slug)}>
                  <Settings className="mr-2 size-4" />
                  {t('manage')}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href={`/apps/courses/${course.slug}`}>
                  <ExternalLink className="mr-2 size-4" />
                  {tc('courseContent')}
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: { sorting, columnFilters },
    initialState: { pagination: { pageSize: 10 } },
  })

  // Sync URL param → table filter on mount
  useEffect(() => {
    if (statusParam) {
      table.getColumn('status')?.setFilterValue(statusParam)
    }
  }, [])

  return (
    <div>
      {/* Toolbar */}
      <div className="flex items-center gap-2 px-5 py-3">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-text-tertiary" />
          <Input
            placeholder={tc('searchPlaceholder')}
            value={(table.getColumn('title')?.getFilterValue() as string) ?? ''}
            onChange={(e) =>
              table.getColumn('title')?.setFilterValue(e.target.value)
            }
            className="h-8 w-56 pl-8 text-sm"
          />
        </div>
        {/* Status filter pills */}
        <div className="flex gap-1">
          {['', 'PUBLISHED', 'DRAFT'].map((status) => {
            const isActive = statusParam === status
            return (
              <button
                key={status}
                type="button"
                onClick={() => {
                  setStatusParam(status)
                  table.getColumn('status')?.setFilterValue(status || undefined)
                }}
                className={cn(
                  'h-7 rounded-md px-2.5 text-[11px] font-medium transition-colors',
                  isActive
                    ? 'bg-accent text-foreground'
                    : 'text-text-tertiary hover:bg-accent hover:text-muted-foreground',
                )}
              >
                {status
                  ? tc(`status.${status.toLowerCase() as 'draft' | 'published'}`)
                  : tc('tabs.all')}
              </button>
            )
          })}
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
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className="px-5 py-3">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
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
      {table.getPageCount() > 1 && (
        <div className="flex items-center justify-between border-t border-border px-5 py-3">
          <span className="text-[11px] text-text-tertiary">
            {tc('page', {
              page: table.getState().pagination.pageIndex + 1,
              total: table.getPageCount(),
            })}
          </span>
          <div className="flex gap-1.5">
            <Button
              variant="outline"
              size="sm"
              className="h-7 text-xs"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              {tc('prev')}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-7 text-xs"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              {tc('next')}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
