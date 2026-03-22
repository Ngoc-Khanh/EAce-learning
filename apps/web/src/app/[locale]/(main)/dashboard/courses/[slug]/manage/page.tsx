'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@workspace/ui/components/accordion'
import { Badge } from '@workspace/ui/components/badge'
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
import { Separator } from '@workspace/ui/components/separator'
import { Textarea } from '@workspace/ui/components/textarea'
import {
  ArrowLeft,
  BookOpen,
  FileText,
  Play,
  Plus,
  HelpCircle,
} from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { DASHBOARD_ROUTE, LOGIN_ROUTE } from 'src/lib/consts/routes'
import { Link } from 'src/lib/i18n'
import { api } from 'src/lib/services/api'

interface Lesson {
  globalId: string
  title: string
  type: string
  order: number
  duration: number | null
  isFree: boolean
}

interface Section {
  globalId: string
  title: string
  order: number
  lessons: Lesson[]
}

interface CourseDetail {
  globalId: string
  title: string
  slug: string
  status: string
}

const lessonTypeIcon = {
  video: Play,
  text: FileText,
  quiz: HelpCircle,
}

export default function ManageCoursePage() {
  const t = useTranslations('dashboard')
  const { data: session, status } = useSession()
  const router = useRouter()
  const params = useParams()
  const slug = params.slug as string
  const token = (session?.user as any)?.accessToken
  const role = ((session?.user as any)?.role as string)?.toLowerCase()

  const [course, setCourse] = useState<CourseDetail | null>(null)
  const [sections, setSections] = useState<Section[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Add section form
  const [sectionTitle, setSectionTitle] = useState('')
  const [sectionOrder, setSectionOrder] = useState('')
  const [addingSection, setAddingSection] = useState(false)

  // Per-section lesson form visibility
  const [showLessonForm, setShowLessonForm] = useState<Record<string, boolean>>(
    {}
  )
  const [addingLesson, setAddingLesson] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (status === 'unauthenticated') router.push(LOGIN_ROUTE)
  }, [status])

  const fetchContent = async () => {
    if (!slug) return
    setIsLoading(true)
    try {
      const [courseRes, contentRes] = await Promise.all([
        api.get<{ course: CourseDetail }>(`/eace-learning/courses/${slug}`),
        api.get<{ sections: Section[] }>(
          `/eace-learning/courses/${slug}/content`
        ),
      ])
      if (courseRes.success && courseRes.data)
        setCourse(courseRes.data.course)
      if (contentRes.success && contentRes.data)
        setSections(contentRes.data.sections)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (token && slug) fetchContent()
  }, [token, slug])

  if (role !== 'admin' && role !== 'instructor') {
    return (
      <div className="flex items-center justify-center py-16">
        <p className="text-muted-foreground">
          You do not have permission to view this page.
        </p>
      </div>
    )
  }

  const handleAddSection = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!sectionTitle.trim() || !course) return

    setAddingSection(true)
    try {
      const res = await api.post(
        '/eace-learning/sections',
        {
          title: sectionTitle,
          order: sectionOrder ? Number(sectionOrder) : undefined,
          courseGlobalId: course.globalId,
        },
        { token }
      )
      if (res.success) {
        toast.success(t('sectionAdded'))
        setSectionTitle('')
        setSectionOrder('')
        fetchContent()
      } else {
        toast.error(res.message?.[0] || 'Error')
      }
    } finally {
      setAddingSection(false)
    }
  }

  const handleAddLesson = async (
    e: React.FormEvent<HTMLFormElement>,
    sectionGlobalId: string
  ) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const title = formData.get('title') as string
    const type = formData.get('type') as string
    const content = (formData.get('content') as string) || null
    const videoUrl = (formData.get('videoUrl') as string) || null
    const duration = Number(formData.get('duration')) || undefined
    const order = Number(formData.get('order')) || undefined
    const isFree = formData.get('isFree') === 'on'

    if (!title.trim() || !type) return

    setAddingLesson((prev) => ({ ...prev, [sectionGlobalId]: true }))
    try {
      const res = await api.post(
        '/eace-learning/lessons',
        { title, type, content, videoUrl, duration, order, isFree, sectionGlobalId },
        { token }
      )
      if (res.success) {
        toast.success(t('lessonAdded'))
        setShowLessonForm((prev) => ({ ...prev, [sectionGlobalId]: false }))
        fetchContent()
      } else {
        toast.error(res.message?.[0] || 'Error')
      }
    } finally {
      setAddingLesson((prev) => ({ ...prev, [sectionGlobalId]: false }))
    }
  }

  if (isLoading) {
    return <p className="p-8 text-muted-foreground">{t('manageCourse')}...</p>
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Link
        href={DASHBOARD_ROUTE}
        className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        {t('backToDashboard')}
      </Link>

      <div className="mb-2 flex items-center gap-3">
        <h1 className="text-3xl font-bold">{course?.title}</h1>
        {course && (
          <Badge variant={course.status === 'PUBLISHED' ? 'default' : 'secondary'}>
            {course.status}
          </Badge>
        )}
      </div>
      <div className="mb-8 flex items-center justify-between">
        <p className="text-muted-foreground">
          {t('manageCourse')} — {sections.length} {t('sections')}
        </p>
        {course && (
          <Button
            variant={course.status === 'PUBLISHED' ? 'outline' : 'default'}
            size="sm"
            onClick={async () => {
              const newStatus = course.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED'
              const res = await api.patch(
                `/eace-learning/courses/${course.slug}/status`,
                { status: newStatus },
                { token }
              )
              if (res.success) {
                toast.success(
                  newStatus === 'PUBLISHED' ? t('coursePublished') : t('courseUnpublished')
                )
                fetchContent()
              } else {
                toast.error(res.message?.[0] || 'Error')
              }
            }}
          >
            {course.status === 'PUBLISHED' ? t('unpublish') : t('publish')}
          </Button>
        )}
      </div>

      {/* Add Section */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg">{t('addSection')}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddSection} className="flex gap-2">
            <Input
              placeholder={t('sectionTitle')}
              value={sectionTitle}
              onChange={(e) => setSectionTitle(e.target.value)}
              className="flex-1"
              required
            />
            <Input
              placeholder={t('order')}
              value={sectionOrder}
              onChange={(e) => setSectionOrder(e.target.value)}
              type="number"
              className="w-24"
            />
            <Button type="submit" disabled={addingSection}>
              <Plus className="mr-1 size-4" />
              {addingSection ? t('saving') : t('addSection')}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Sections & Lessons */}
      {sections.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          {t('noSections')}
        </p>
      ) : (
        <Accordion type="multiple" className="space-y-4">
          {sections.map((section) => (
            <AccordionItem
              key={section.globalId}
              value={section.globalId}
              className="rounded-lg border px-4"
            >
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className="text-xs">
                    #{section.order}
                  </Badge>
                  <span className="font-medium">{section.title}</span>
                  <span className="text-xs text-muted-foreground">
                    ({section.lessons.length} {t('sections')})
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                {/* Lesson list */}
                {section.lessons.length > 0 && (
                  <div className="mb-4 space-y-2">
                    {section.lessons.map((lesson) => {
                      const Icon =
                        lessonTypeIcon[
                          lesson.type as keyof typeof lessonTypeIcon
                        ] || BookOpen
                      return (
                        <div
                          key={lesson.globalId}
                          className="flex items-center justify-between rounded-md bg-muted/50 px-3 py-2 text-sm"
                        >
                          <div className="flex items-center gap-2">
                            <Icon className="size-4 text-muted-foreground" />
                            <span>{lesson.title}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {lesson.isFree && (
                              <Badge variant="secondary" className="text-xs">
                                {t('lessonIsFree')}
                              </Badge>
                            )}
                            {lesson.duration && (
                              <span className="text-xs text-muted-foreground">
                                {Math.floor(lesson.duration / 60)}m
                              </span>
                            )}
                            <Badge variant="outline" className="text-xs">
                              #{lesson.order}
                            </Badge>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}

                {/* Add Lesson toggle */}
                {!showLessonForm[section.globalId] ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setShowLessonForm((prev) => ({
                        ...prev,
                        [section.globalId]: true,
                      }))
                    }
                  >
                    <Plus className="mr-1 size-4" />
                    {t('addLesson')}
                  </Button>
                ) : (
                  <>
                    <Separator className="my-4" />
                    <form
                      onSubmit={(e) => handleAddLesson(e, section.globalId)}
                      className="space-y-3"
                    >
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <Label className="text-xs">{t('lessonTitle')}</Label>
                          <Input name="title" required />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">{t('lessonType')}</Label>
                          <Select name="type" defaultValue="video">
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="video">{t('video')}</SelectItem>
                              <SelectItem value="text">{t('text')}</SelectItem>
                              <SelectItem value="quiz">{t('quiz')}</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">{t('lessonVideoUrl')}</Label>
                        <Input name="videoUrl" />
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">{t('lessonContent')}</Label>
                        <Textarea name="content" rows={3} />
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div className="space-y-1">
                          <Label className="text-xs">
                            {t('lessonDuration')}
                          </Label>
                          <Input name="duration" type="number" min={0} />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">{t('order')}</Label>
                          <Input name="order" type="number" />
                        </div>
                        <div className="flex items-end gap-2 pb-1">
                          <input
                            type="checkbox"
                            name="isFree"
                            id={`isFree-${section.globalId}`}
                            className="size-4"
                          />
                          <Label
                            htmlFor={`isFree-${section.globalId}`}
                            className="text-xs"
                          >
                            {t('lessonIsFree')}
                          </Label>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          type="submit"
                          size="sm"
                          disabled={addingLesson[section.globalId]}
                        >
                          {addingLesson[section.globalId]
                            ? t('saving')
                            : t('addLesson')}
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setShowLessonForm((prev) => ({
                              ...prev,
                              [section.globalId]: false,
                            }))
                          }
                        >
                          Cancel
                        </Button>
                      </div>
                    </form>
                  </>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </div>
  )
}
