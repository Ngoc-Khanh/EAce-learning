'use client'

import {
  DASHBOARD_MANAGE_COURSE_ROUTE,
  DASHBOARD_ROUTE,
  LOGIN_ROUTE,
} from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n'
import { api } from '@/src/lib/services/api'
import { Button } from '@workspace/ui/components/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@workspace/ui/components/card'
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
import { ArrowLeft } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'

interface Category {
  globalId: string
  name: string
  slug: string
}

export default function CreateCoursePage() {
  const t = useTranslations('dashboard')
  const tc = useTranslations('courses')
  const { data: session, status } = useSession()
  const router = useRouter()
  const token = session?.user?.accessToken
  const role = session?.user?.role?.toLowerCase()

  const [categories, setCategories] = useState<Category[]>([])
  const [level, setLevel] = useState('')
  const [categoryGlobalId, setCategoryGlobalId] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated') router.push(LOGIN_ROUTE)
  }, [status])

  useEffect(() => {
    api
      .get<{ categories: Category[] }>('/eace-learning/categories')
      .then((res) => {
        if (res.success && res.data) setCategories(res.data.categories)
      })
  }, [])

  if (role !== 'admin' && role !== 'instructor') {
    return (
      <div className="flex items-center justify-center py-16">
        <p className="text-muted-foreground">
          You do not have permission to view this page.
        </p>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const title = formData.get('title') as string
    const description = (formData.get('description') as string) || null
    const thumbnail = (formData.get('thumbnail') as string) || null
    const price = Number(formData.get('price')) || 0

    if (!title.trim() || !level || !categoryGlobalId) return

    setIsSubmitting(true)
    try {
      const res = await api.post<{
        globalId: string
        title: string
        slug: string
      }>(
        '/eace-learning/courses',
        { title, description, thumbnail, price, level, categoryGlobalId },
        { token }
      )
      if (res.success && res.data) {
        toast.success(t('courseCreated'))
        router.push(DASHBOARD_MANAGE_COURSE_ROUTE(res.data.slug))
      } else {
        toast.error(res.message?.[0] || 'Error')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <Link
        href={DASHBOARD_ROUTE}
        className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        {t('backToDashboard')}
      </Link>

      <Card>
        <CardHeader>
          <CardTitle>{t('createCourse')}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">{t('courseTitle')}</Label>
              <Input id="title" name="title" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">{t('courseDescription')}</Label>
              <Textarea id="description" name="description" rows={4} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="thumbnail">{t('courseThumbnail')}</Label>
              <Input id="thumbnail" name="thumbnail" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">{t('coursePrice')}</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  min={0}
                  defaultValue={0}
                />
              </div>

              <div className="space-y-2">
                <Label>{t('courseLevel')}</Label>
                <Select value={level} onValueChange={setLevel}>
                  <SelectTrigger>
                    <SelectValue placeholder={t('courseLevel')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="BEGINNER">{tc('beginner')}</SelectItem>
                    <SelectItem value="INTERMEDIATE">
                      {tc('intermediate')}
                    </SelectItem>
                    <SelectItem value="ADVANCED">{tc('advanced')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>{t('courseCategory')}</Label>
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

            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? t('creating') : t('create')}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
