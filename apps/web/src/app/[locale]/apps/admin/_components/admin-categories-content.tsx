'use client'

import { api } from '@/src/lib/services/api'
import { Avatar, AvatarFallback } from '@workspace/ui/components/avatar'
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
import { Textarea } from '@workspace/ui/components/textarea'
import { cn } from '@workspace/ui/lib/utils'
import {
  FolderTree,
  ImageIcon,
  Loader2,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { useCallback, useEffect, useState } from 'react'
import { toast } from 'sonner'

/* ─── Types ───────────────────────────────────────────────── */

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

/* ─── Category Form Dialog ────────────────────────────────── */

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
      ? await api.patch(
          `/eace-learning/categories/${category.globalId}`,
          body,
          { token }
        )
      : await api.post('/eace-learning/categories', body, { token })

    setIsSubmitting(false)

    if (res.success) {
      toast.success(isEditing ? t('categoryUpdated') : t('categoryCreated'))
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
            <div
              className={cn(
                'mx-auto mb-3 flex size-12 items-center justify-center rounded-full',
                isEditing ? 'bg-blue-500/10' : 'bg-primary/10'
              )}
            >
              {isEditing ? (
                <Pencil className="size-5 text-blue-400" />
              ) : (
                <Plus className="size-5 text-primary" />
              )}
            </div>
            <DialogTitle className="text-center">
              {isEditing ? t('editCategory') : t('createCategory')}
            </DialogTitle>
            <DialogDescription className="text-center">
              {isEditing ? t('editCategoryDesc') : t('createCategoryDesc')}
            </DialogDescription>
          </DialogHeader>

          <div className="mt-5 space-y-4">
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

          <DialogFooter className="mt-6 gap-2 sm:gap-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              {t('cancel')}
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={isSubmitting || !name.trim()}
            >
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

/* ─── Delete Confirmation Dialog ──────────────────────────── */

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
      { token }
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
          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-destructive/10">
            <Trash2 className="size-5 text-destructive" />
          </div>
          <DialogTitle className="text-center">
            {t('deleteCategory')}
          </DialogTitle>
          <DialogDescription className="text-center">
            {t('deleteCategoryDesc', { name: category?.name ?? '' })}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-4 gap-2 sm:gap-2">
          <Button
            type="button"
            variant="outline"
            className="flex-1"
            onClick={() => onOpenChange(false)}
            disabled={isDeleting}
          >
            {t('cancel')}
          </Button>
          <Button
            variant="destructive"
            className="flex-1"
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

/* ═══════════════════════════════════════════════════════════ */
/* ─── Main Component ──────────────────────────────────────── */
/* ═══════════════════════════════════════════════════════════ */

export function AdminCategoriesContent() {
  const t = useTranslations('dashboard')
  const { data: session } = useSession()
  const token = session?.user?.accessToken

  const [data, setData] = useState<CategoryRow[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchInput, setSearchInput] = useState('')

  // Dialog state
  const [formOpen, setFormOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<CategoryRow | null>(
    null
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

  // Filter data by search
  const filtered = searchInput
    ? data.filter(
        (cat) =>
          cat.name.toLowerCase().includes(searchInput.toLowerCase()) ||
          cat.slug.toLowerCase().includes(searchInput.toLowerCase())
      )
    : data

  const totalChildren = data.reduce(
    (acc, cat) => acc + (cat.children?.length ?? 0),
    0
  )

  return (
    <div>
      {/* ── Stat cards ──────────────────────────────────────── */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label={t('categoryManagement')}
          value={data.length}
          icon={FolderTree}
          color="bg-violet-500/10 text-violet-400"
        />
        <StatCard
          label={t('subcategories')}
          value={totalChildren}
          icon={FolderTree}
          color="bg-blue-500/10 text-blue-400"
        />
        <StatCard
          label={t('totalCourses', { defaultValue: 'Total Courses' })}
          value={data.length + totalChildren}
          icon={ImageIcon}
          color="bg-emerald-500/10 text-emerald-400"
        />
      </div>

      {/* ── Table card ──────────────────────────────────────── */}
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        {/* Toolbar */}
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <div className="relative min-w-60 flex-1">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-quaternary" />
            <Input
              placeholder={t('searchCategories')}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="h-9 pl-9 text-sm"
            />
          </div>
          <Button size="sm" className="h-9 gap-1.5" onClick={openCreate}>
            <Plus className="size-3.5" />
            {t('addCategory')}
          </Button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="w-12 px-5 py-2.5 text-left text-[11px] font-medium uppercase tracking-wider text-text-quaternary">
                  #
                </th>
                <th className="px-5 py-2.5 text-left text-[11px] font-medium uppercase tracking-wider text-text-quaternary">
                  {t('categoryName')}
                </th>
                <th className="px-5 py-2.5 text-left text-[11px] font-medium uppercase tracking-wider text-text-quaternary">
                  {t('categoryDescription')}
                </th>
                <th className="px-5 py-2.5 text-left text-[11px] font-medium uppercase tracking-wider text-text-quaternary">
                  {t('subcategories')}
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
                      <div className="size-10 animate-spin rounded-full border-2 border-border border-t-primary" />
                      <span className="text-xs text-text-tertiary">
                        Loading...
                      </span>
                    </div>
                  </td>
                </tr>
              ) : filtered.length > 0 ? (
                filtered.map((cat, index) => (
                  <tr
                    key={cat.globalId}
                    className="group transition-colors hover:bg-accent/50"
                  >
                    {/* # */}
                    <td className="px-5 py-3.5 text-xs tabular-nums text-text-quaternary">
                      {index + 1}
                    </td>

                    {/* Name */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-violet-500/10 ring-2 ring-border">
                          {cat.thumbnail ? (
                            <img
                              src={cat.thumbnail}
                              alt={cat.name}
                              className="size-9 object-cover"
                            />
                          ) : (
                            <FolderTree className="size-4 text-violet-400" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-foreground">
                            {cat.name}
                          </p>
                          <p className="truncate text-[11px] text-text-tertiary">
                            {cat.slug}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Description */}
                    <td className="px-5 py-3.5">
                      {cat.description ? (
                        <p className="max-w-xs truncate text-sm text-muted-foreground">
                          {cat.description}
                        </p>
                      ) : (
                        <span className="text-xs text-text-quaternary">-</span>
                      )}
                    </td>

                    {/* Subcategories */}
                    <td className="px-5 py-3.5">
                      {(cat.children?.length ?? 0) > 0 ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-2.5 py-1 text-[11px] font-semibold text-blue-400">
                          <FolderTree className="size-3" />
                          {cat.children?.length}
                        </span>
                      ) : (
                        <span className="text-xs text-text-quaternary">-</span>
                      )}
                    </td>

                    {/* Date */}
                    <td className="px-5 py-3.5">
                      <span className="text-xs tabular-nums text-muted-foreground">
                        {new Date(cat.createdAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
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
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="h-80">
                    <div className="flex flex-col items-center justify-center gap-3">
                      <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary">
                        <FolderTree className="size-6 text-text-quaternary" />
                      </div>
                      <p className="text-sm font-medium text-muted-foreground">
                        {t('noCategories')}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-1 gap-1.5 text-xs"
                        onClick={openCreate}
                      >
                        <Plus className="size-3" />
                        {t('addCategory')}
                      </Button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        {filtered.length > 0 && (
          <div className="border-t border-border bg-secondary/30 px-5 py-3">
            <span className="text-[11px] text-text-tertiary">
              {t('totalCategories', { count: filtered.length })}
            </span>
          </div>
        )}
      </div>

      {/* Dialogs */}
      {token && (
        <>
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
      )}
    </div>
  )
}
