'use client'

import { useAppContext } from '@/src/components/layouts/apps/providers/app-context'
import { DASHBOARD_MANAGE_COURSE_ROUTE } from '@/src/lib/consts/routes'
import { useRouter } from '@/src/lib/i18n/routing'
import { api } from '@/src/lib/services/api'
import type {
  Category,
  ICreateCourseResponseDto,
} from '@/src/types/models'
import { CourseLevels } from '@/src/types/models'
import { Button } from '@workspace/ui/components/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@workspace/ui/components/dialog'
import { Input } from '@workspace/ui/components/input'
import { Label } from '@workspace/ui/components/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@workspace/ui/components/select'
import { Textarea } from '@workspace/ui/components/textarea'
import { GraduationCap, Loader2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'

type CreateCourseDialogProps = {
  open: boolean
  onClose: () => void
  onSuccess?: () => void
}

const CreateCourseDialog = ({
  open,
  onClose,
  onSuccess,
}: CreateCourseDialogProps) => {
  const t = useTranslations('dashboard')
  const tc = useTranslations('courses')
  const { userInfo } = useAppContext()
  const router = useRouter()

  const [categories, setCategories] = useState<Category[]>([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [thumbnail, setThumbnail] = useState('')
  const [price, setPrice] = useState('0')
  const [level, setLevel] = useState<CourseLevels | ''>('')
  const [categoryGlobalId, setCategoryGlobalId] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!open) return
    api
      .get<{ categories: Category[] }>('/eace-learning/categories')
      .then((res) => {
        if (res.success && res.data) setCategories(res.data.categories)
      })
  }, [open])

  const resetForm = () => {
    setTitle('')
    setDescription('')
    setThumbnail('')
    setPrice('0')
    setLevel('')
    setCategoryGlobalId('')
  }

  const handleClose = () => {
    if (isSubmitting) return
    resetForm()
    onClose()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !level || !categoryGlobalId) return

    setIsSubmitting(true)
    try {
      const res = await api.post<ICreateCourseResponseDto>(
        '/eace-learning/courses',
        {
          title,
          description: description || null,
          thumbnail: thumbnail || null,
          price: Number(price) || 0,
          level,
          categoryGlobalId,
        },
        { token: userInfo.accessToken },
      )
      if (res.success && res.data) {
        toast.success(t('courseCreated'))
        resetForm()
        onClose()
        onSuccess?.()
        router.push(DASHBOARD_MANAGE_COURSE_ROUTE(res.data.slug))
      } else {
        toast.error(res.message?.[0] || 'Error')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const isValid = title.trim() && level && categoryGlobalId

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 flex size-10 items-center justify-center rounded-xl">
              <GraduationCap className="text-primary size-5" />
            </div>
            <div>
              <DialogTitle>{t('createCourse')}</DialogTitle>
              <DialogDescription className="mt-0.5">
                {tc('myCoursesDesc')}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title - required */}
          <div className="space-y-1.5">
            <Label htmlFor="course-title" className="text-[13px]">
              {t('courseTitle')} <span className="text-destructive">*</span>
            </Label>
            <Input
              id="course-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t('courseTitlePlaceholder', {
                defaultValue: 'e.g. NestJS Course from Basic to Advanced',
              })}
              autoFocus
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="course-desc" className="text-[13px]">
              {t('courseDescription')}
            </Label>
            <Textarea
              id="course-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('courseDescription')}
              rows={2}
              className="resize-none"
            />
          </div>

          {/* Level + Category - required */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-[13px]">
                {t('courseLevel')} <span className="text-destructive">*</span>
              </Label>
              <Select value={level} onValueChange={(v) => setLevel(v as CourseLevels)}>
                <SelectTrigger>
                  <SelectValue placeholder={t('courseLevel')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={CourseLevels.BEGINNER}>{tc('beginner')}</SelectItem>
                  <SelectItem value={CourseLevels.INTERMEDIATE}>
                    {tc('intermediate')}
                  </SelectItem>
                  <SelectItem value={CourseLevels.ADVANCED}>{tc('advanced')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-[13px]">
                {t('courseCategory')}{' '}
                <span className="text-destructive">*</span>
              </Label>
              <Select
                value={categoryGlobalId}
                onValueChange={setCategoryGlobalId}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t('courseCategory')} />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.globalId} value={cat.globalId}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Price + Thumbnail */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-[13px]">{t('coursePrice')}</Label>
              <Input
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[13px]">{t('courseThumbnail')}</Label>
              <Input
                value={thumbnail}
                onChange={(e) => setThumbnail(e.target.value)}
                placeholder="https://..."
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              {tc('cancel')}
            </Button>
            <Button type="submit" disabled={isSubmitting || !isValid}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  {t('creating')}
                </>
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

export default CreateCourseDialog
