'use client'

import { Button } from '@workspace/ui/components/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@workspace/ui/components/card'
import { Input } from '@workspace/ui/components/input'
import { Label } from '@workspace/ui/components/label'
import { Textarea } from '@workspace/ui/components/textarea'
import { ArrowLeft } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { DASHBOARD_ROUTE, LOGIN_ROUTE } from 'src/lib/consts/routes'
import { Link } from 'src/lib/i18n'
import { api } from 'src/lib/services/api'

export default function CreateCategoryPage() {
  const t = useTranslations('dashboard')
  const { data: session, status } = useSession()
  const router = useRouter()
  const token = (session?.user as any)?.accessToken
  const role = ((session?.user as any)?.role as string)?.toLowerCase()
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated') router.push(LOGIN_ROUTE)
  }, [status])

  if (role !== 'admin') {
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
    const name = formData.get('name') as string
    const description = (formData.get('description') as string) || null
    const thumbnail = (formData.get('thumbnail') as string) || null

    if (!name.trim()) return

    setIsSubmitting(true)
    try {
      const res = await api.post(
        '/eace-learning/categories',
        { name, description, thumbnail },
        { token }
      )
      if (res.success) {
        toast.success(t('categoryCreated'))
        router.push(DASHBOARD_ROUTE)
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
          <CardTitle>{t('createCategory')}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">{t('categoryName')}</Label>
              <Input id="name" name="name" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">{t('categoryDescription')}</Label>
              <Textarea id="description" name="description" rows={3} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="thumbnail">{t('categoryThumbnail')}</Label>
              <Input id="thumbnail" name="thumbnail" />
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
