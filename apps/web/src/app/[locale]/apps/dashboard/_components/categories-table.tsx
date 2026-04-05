'use client'

import { api } from '@/src/lib/services/api'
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@workspace/ui/components/dropdown-menu'
import { Input } from '@workspace/ui/components/input'
import { Label } from '@workspace/ui/components/label'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@workspace/ui/components/table'
import { Textarea } from '@workspace/ui/components/textarea'
import { cn } from '@workspace/ui/lib/utils'
import {
  type ColumnDef,
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  type SortingState,
  useReactTable,
} from '@tanstack/react-table'
import {
  ArrowUpDown,
  FolderTree,
  ImageIcon,
  Loader2,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useCallback, useEffect, useState } from 'react'
import { toast } from 'sonner'

interface CategoryRow {
  globalId: string
  name: string
  slug: string
  description: string | null
  thumbnail: string | null
  createdAt: string
  updatedAt: string
  children?: CategoryRow[]
}

interface CategoriesResponse {
  categories: CategoryRow[]
}

/* ─── Category Form Dialog ─────────────────────────────── */

function CategoryFormDialog({
  open,
  onOpenChange,
  token,
  category,
  onSuccess,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  token: string
  category?: CategoryRow | null
  onSuccess: () => void
}) {
  const t = useTranslations('dashboard')
  const isEditing = !!category

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [thumbnail, setThumbnail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (open) {
      setName(category?.name ?? '')
      setDescription(category?.description ?? '')
      setThumbnail(category?.thumbnail ?? '')
    }
  }, [open, category])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    setIsSubmitting(true)

    const body = {
      name: name.trim(),
      description: description.trim() || null,
      thumbnail: thumbnail.trim() || null,
    }

    const res = isEditing
      ? await api.patch(`/eace-learning/categories/${category.globalId}`, body, {
          token,
        })
      : await api.post('/eace-learning/categories', body, { token })

    setIsSubmitting(false)

    if (res.success) {
      toast.success(
        isEditing ? t('categoryUpdated') : t('categoryCreated'),
      )
      onOpenChange(false)
      onSuccess()
    } else {
      toast.error(res.message?.[0] || 'Error')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {isEditing ? t('editCategory') : t('createCategory')}
            </DialogTitle>
            <DialogDescription>
              {isEditing
                ? t('editCategoryDesc')
                : t('createCategoryDesc')}
            </DialogDescription>
          </DialogHeader>

          <div className="mt-5 space-y-4">
            {/* Name */}
            <div className="space-y-1.5">
              <Label htmlFor="cat-name" className="text-[13px]">
                {t('categoryName')}{' '}
                <span className="text-destructive">*</span>
              </Label>
              <Input
                id="cat-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('categoryNamePlaceholder')}
                autoFocus
              />
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <Label htmlFor="cat-desc" className="text-[13px]">
                {t('categoryDescription')}
              </Label>
              <Textarea
                id="cat-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t('categoryDescPlaceholder')}
                rows={3}
                className="resize-none"
              />
            </div>

            {/* Thumbnail */}
            <div className="space-y-1.5">
              <Label htmlFor="cat-thumb" className="text-[13px]">
                {t('categoryThumbnail')}
              </Label>
              <Input
                id="cat-thumb"
                value={thumbnail}
                onChange={(e) => setThumbnail(e.target.value)}
                placeholder="https://..."
              />
            </div>
          </div>

          <DialogFooter className="mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              {t('cancel')}
            </Button>
            <Button type="submit" disabled={isSubmitting || !name.trim()}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                  {t('saving')}
                </>
              ) : isEditing ? (
                t('saveChanges')
              ) : (
                t('create')
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/* ─── Delete Confirmation Dialog ───────────────────────── */

function DeleteCategoryDialog({
  open,
  onOpenChange,
  token,
  category,
  onSuccess,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  token: string
  category: CategoryRow | null
  onSuccess: () => void
}) {
  const t = useTranslations('dashboard')
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!category) return
    setIsDeleting(true)

    const res = await api.delete(
      `/eace-learning/categories/${category.globalId}`,
      { token },
    )

    setIsDeleting(false)

    if (res.success) {
      toast.success(t('categoryDeleted'))
      onOpenChange(false)
      onSuccess()
    } else {
      toast.error(res.message?.[0] || 'Error')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>{t('deleteCategory')}</DialogTitle>
          <DialogDescription>
            {t('deleteCategoryDesc', { name: category?.name ?? '' })}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isDeleting}
          >
            {t('cancel')}
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? (
              <>
                <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                {t('deleting')}
              </>
            ) : (
              t('delete')
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/* ─── Categories Table ─────────────────────────────────── */

export function CategoriesTable({ token }: { token: string }) {
  const t = useTranslations('dashboard')

  const [data, setData] = useState<CategoryRow[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])

  // Dialog state
  const [formOpen, setFormOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<CategoryRow | null>(
    null,
  )
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [deletingCategory, setDeletingCategory] =
    useState<CategoryRow | null>(null)

  const fetchCategories = useCallback(async () => {
    setIsLoading(true)
    const res = await api.get<CategoriesResponse>('/eace-learning/categories')
    if (res.success && res.data) {
      setData(res.data.categories)
    }
    setIsLoading(false)
  }, [])

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  const openCreate = () => {
    setEditingCategory(null)
    setFormOpen(true)
  }

  const openEdit = (cat: CategoryRow) => {
    setEditingCategory(cat)
    setFormOpen(true)
  }

  const openDelete = (cat: CategoryRow) => {
    setDeletingCategory(cat)
    setDeleteOpen(true)
  }

  const columns: ColumnDef<CategoryRow>[] = [
    {
      accessorKey: 'name',
      header: ({ column }) => (
        <Button
          variant="ghost"
          size="sm"
          className="-ml-3 h-8 text-[11px] uppercase tracking-wider"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          {t('categoryName')}
          <ArrowUpDown className="ml-1 size-3" />
        </Button>
      ),
      cell: ({ row }) => {
        const cat = row.original
        return (
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/10">
              {cat.thumbnail ? (
                <img
                  src={cat.thumbnail}
                  alt={cat.name}
                  className="size-8 rounded-lg object-cover"
                />
              ) : (
                <FolderTree className="size-4 text-violet-400" />
              )}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">
                {cat.name}
              </p>
              <p className="truncate text-[11px] text-text-tertiary">
                {cat.slug}
              </p>
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: 'description',
      header: t('categoryDescription'),
      cell: ({ row }) => {
        const desc = row.getValue('description') as string | null
        return desc ? (
          <p className="max-w-xs truncate text-sm text-muted-foreground">
            {desc}
          </p>
        ) : (
          <span className="text-text-quaternary">-</span>
        )
      },
    },
    {
      accessorKey: 'children',
      header: t('subcategories'),
      cell: ({ row }) => {
        const children = row.original.children
        const count = children?.length ?? 0
        return count > 0 ? (
          <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-500/10 px-2 py-0.5 text-[11px] font-semibold text-blue-400">
            {count}
          </span>
        ) : (
          <span className="text-text-quaternary">-</span>
        )
      },
    },
    {
      accessorKey: 'createdAt',
      header: ({ column }) => (
        <Button
          variant="ghost"
          size="sm"
          className="-ml-3 h-8 text-[11px] uppercase tracking-wider"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          {t('createdAt')}
          <ArrowUpDown className="ml-1 size-3" />
        </Button>
      ),
      cell: ({ row }) => (
        <span className="text-xs tabular-nums text-muted-foreground">
          {new Date(row.getValue('createdAt')).toLocaleDateString()}
        </span>
      ),
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const cat = row.original
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="size-8 p-0">
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem onClick={() => openEdit(cat)}>
                <Pencil className="mr-2 size-4" />
                {t('editCategory')}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => openDelete(cat)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="mr-2 size-4" />
                {t('deleteCategory')}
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
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: { sorting, columnFilters },
  })

  return (
    <>
      {/* Toolbar */}
      <div className="flex items-center gap-2 px-5 py-3">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-text-tertiary" />
          <Input
            placeholder={t('searchCategories')}
            value={
              (table.getColumn('name')?.getFilterValue() as string) ?? ''
            }
            onChange={(e) =>
              table.getColumn('name')?.setFilterValue(e.target.value)
            }
            className="h-8 w-56 pl-8 text-sm"
          />
        </div>
        <Button
          size="sm"
          className="h-8 gap-1.5 text-xs"
          onClick={openCreate}
        >
          <Plus className="size-3.5" />
          {t('addCategory')}
        </Button>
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
                <div className="flex flex-col items-center gap-2">
                  <FolderTree className="size-8 text-text-quaternary" />
                  <p>{t('noCategories')}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-1 h-7 gap-1.5 text-xs"
                    onClick={openCreate}
                  >
                    <Plus className="size-3" />
                    {t('addCategory')}
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {/* Pagination info */}
      {data.length > 0 && (
        <div className="border-t border-border px-5 py-3">
          <span className="text-[11px] text-text-tertiary">
            {t('totalCategories', { count: data.length })}
          </span>
        </div>
      )}

      {/* Dialogs */}
      <CategoryFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        token={token}
        category={editingCategory}
        onSuccess={fetchCategories}
      />
      <DeleteCategoryDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        token={token}
        category={deletingCategory}
        onSuccess={fetchCategories}
      />
    </>
  )
}
