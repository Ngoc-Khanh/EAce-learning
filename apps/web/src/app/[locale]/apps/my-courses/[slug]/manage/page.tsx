'use client'

import { useAppContext } from '@/src/components/layouts/apps/providers/app-context'
import { MY_COURSES_ROUTE } from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n'
import { api } from '@/src/lib/services/api'
import type { IGetCourseContentResponseDto } from '@/src/types/models'
import { CourseStatuses } from '@/src/types/models'
import { Button } from '@workspace/ui/components/button'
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
import { cn } from '@workspace/ui/lib/utils'
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Clock,
  FileText,
  Globe,
  GripVertical,
  HelpCircle,
  Layers,
  Loader2,
  Play,
  Plus,
  Users,
  X,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'

type Section = IGetCourseContentResponseDto['sections'][number]

interface CourseInfo {
  globalId: string
  title: string
  slug: string
  description: string | null
  thumbnail: string | null
  status: string
  level: string
  price: number
  category: { name: string; slug: string }
}

const lessonTypeIcon = {
  video: Play,
  text: FileText,
  quiz: HelpCircle,
} as const

const lessonTypeColor = {
  video: 'text-blue-400',
  text: 'text-emerald-400',
  quiz: 'text-amber-400',
} as const

export default function ManageCoursePage() {
  const t = useTranslations('dashboard')
  const tc = useTranslations('courses')
  const { userInfo } = useAppContext()
  const { slug } = useParams<{ slug: string }>()
  const token = userInfo.accessToken

  const [course, setCourse] = useState<CourseInfo | null>(null)
  const [sections, setSections] = useState<Section[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [expandedSections, setExpandedSections] = useState<string[]>([])

  // Add section
  const [showAddSection, setShowAddSection] = useState(false)
  const [sectionTitle, setSectionTitle] = useState('')
  const [addingSection, setAddingSection] = useState(false)

  // Add lesson (per section)
  const [addingLessonFor, setAddingLessonFor] = useState<string | null>(null)
  const [savingLesson, setSavingLesson] = useState(false)

  // Publishing
  const [publishing, setPublishing] = useState(false)

  const fetchContent = async () => {
    if (!slug) return
    setIsLoading(true)
    try {
      const [courseRes, contentRes] = await Promise.all([
        api.get<{ course: CourseInfo }>(`/eace-learning/courses/${slug}`),
        api.get<IGetCourseContentResponseDto>(
          `/eace-learning/courses/${slug}/content`,
        ),
      ])
      if (courseRes.success && courseRes.data) setCourse(courseRes.data.course)
      if (contentRes.success && contentRes.data) {
        setSections(contentRes.data.sections)
        setExpandedSections(contentRes.data.sections.map((s) => s.globalId))
      }
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchContent()
  }, [slug])

  const toggleSection = (id: string) => {
    setExpandedSections((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    )
  }

  const handlePublishToggle = async () => {
    if (!course) return
    setPublishing(true)
    const newStatus =
      course.status === CourseStatuses.PUBLISHED
        ? CourseStatuses.DRAFT
        : CourseStatuses.PUBLISHED
    try {
      const res = await api.patch(
        `/eace-learning/courses/${course.slug}/status`,
        { status: newStatus },
        { token },
      )
      if (res.success) {
        toast.success(
          newStatus === CourseStatuses.PUBLISHED
            ? t('coursePublished')
            : t('courseUnpublished'),
        )
        setCourse((prev) => (prev ? { ...prev, status: newStatus } : prev))
      } else {
        toast.error(res.message?.[0] || 'Error')
      }
    } finally {
      setPublishing(false)
    }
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
          order: sections.length + 1,
          courseGlobalId: course.globalId,
        },
        { token },
      )
      if (res.success) {
        toast.success(t('sectionAdded'))
        setSectionTitle('')
        setShowAddSection(false)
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
    sectionGlobalId: string,
  ) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const title = fd.get('title') as string
    const type = fd.get('type') as string
    if (!title.trim() || !type) return

    setSavingLesson(true)
    try {
      const section = sections.find((s) => s.globalId === sectionGlobalId)
      const res = await api.post(
        '/eace-learning/lessons',
        {
          title,
          type,
          content: (fd.get('content') as string) || null,
          videoUrl: (fd.get('videoUrl') as string) || null,
          duration: Number(fd.get('duration')) || undefined,
          order: section ? section.lessons.length + 1 : 1,
          isFree: fd.get('isFree') === 'on',
          sectionGlobalId,
        },
        { token },
      )
      if (res.success) {
        toast.success(t('lessonAdded'))
        setAddingLessonFor(null)
        fetchContent()
      } else {
        toast.error(res.message?.[0] || 'Error')
      }
    } finally {
      setSavingLesson(false)
    }
  }

  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  const totalLessons = sections.reduce((s, sec) => s + sec.lessons.length, 0)
  const totalDuration = sections.reduce(
    (s, sec) => s + sec.lessons.reduce((ls, l) => ls + l.duration, 0),
    0,
  )

  if (isLoading) {
    return (
      <div className="flex h-0 grow items-center justify-center bg-background">
        <Loader2 className="size-5 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!course) {
    return (
      <div className="flex h-0 grow items-center justify-center bg-background">
        <p className="text-sm text-text-tertiary">{tc('courseNotFound')}</p>
      </div>
    )
  }

  const isPublished = course.status === CourseStatuses.PUBLISHED

  return (
    <div className="flex h-0 shrink-0 grow flex-col overflow-y-auto bg-background">
      {/* ── Header ────────────────────────────────────────── */}
      <div className="border-b border-border px-12 py-6">
        <Link
          href={MY_COURSES_ROUTE}
          className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-text-tertiary transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          {tc('myCourses')}
        </Link>

        <div className="flex items-start justify-between gap-6">
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex items-center gap-2">
              <span className="text-xs font-medium text-text-tertiary">
                {course.category.name}
              </span>
              <span
                className={cn(
                  'inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold leading-3',
                  isPublished
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : 'bg-amber-500/10 text-amber-400',
                )}
              >
                <span
                  className={cn(
                    'size-1.5 rounded-full',
                    isPublished ? 'bg-emerald-400' : 'bg-amber-400',
                  )}
                />
                {tc(`status.${isPublished ? 'published' : 'draft'}`)}
              </span>
            </div>
            <h1 className="mb-2 text-xl font-bold text-foreground">
              {course.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-text-tertiary">
              <span className="flex items-center gap-1">
                <Layers className="size-3.5" />
                {sections.length} {t('sections')}
              </span>
              <span className="flex items-center gap-1">
                <BookOpen className="size-3.5" />
                {totalLessons} {tc('lessons')}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="size-3.5" />
                {formatDuration(totalDuration)}
              </span>
            </div>
          </div>

          <Button
            variant={isPublished ? 'outline' : 'default'}
            size="sm"
            onClick={handlePublishToggle}
            disabled={publishing}
            className="shrink-0"
          >
            {publishing ? (
              <Loader2 className="mr-1.5 size-3.5 animate-spin" />
            ) : (
              <Globe className="mr-1.5 size-3.5" />
            )}
            {isPublished ? t('unpublish') : t('publish')}
          </Button>
        </div>
      </div>

      {/* ── Content ───────────────────────────────────────── */}
      <div className="px-12 py-6">
        {/* Section header + add button */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">
            {t('manageCourse')}
          </h2>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 gap-1 text-xs text-muted-foreground"
            onClick={() => setShowAddSection(true)}
          >
            <Plus className="size-3.5" />
            {t('addSection')}
          </Button>
        </div>

        {/* Add section form (inline) */}
        {showAddSection && (
          <form
            onSubmit={handleAddSection}
            className="mb-4 flex items-center gap-2 rounded-lg border border-dashed border-border bg-card p-3"
          >
            <Input
              placeholder={t('sectionTitle')}
              value={sectionTitle}
              onChange={(e) => setSectionTitle(e.target.value)}
              className="h-8 flex-1 text-sm"
              autoFocus
              required
            />
            <Button type="submit" size="sm" className="h-8" disabled={addingSection}>
              {addingSection ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                t('addSection')
              )}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 px-2"
              onClick={() => {
                setShowAddSection(false)
                setSectionTitle('')
              }}
            >
              <X className="size-3.5" />
            </Button>
          </form>
        )}

        {/* Empty state */}
        {sections.length === 0 && !showAddSection && (
          <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border py-16">
            <Layers className="size-8 text-text-quaternary" />
            <p className="text-sm text-text-tertiary">{t('noSections')}</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAddSection(true)}
            >
              <Plus className="mr-1 size-3.5" />
              {t('addSection')}
            </Button>
          </div>
        )}

        {/* Sections */}
        <div className="space-y-1">
          {sections.map((section) => {
            const expanded = expandedSections.includes(section.globalId)

            return (
              <div key={section.globalId}>
                {/* Section header */}
                <div
                  onClick={() => toggleSection(section.globalId)}
                  className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2.5 transition-colors hover:bg-accent"
                >
                  {expanded ? (
                    <ChevronDown className="size-4 text-text-tertiary" />
                  ) : (
                    <ChevronRight className="size-4 text-text-tertiary" />
                  )}
                  <span className="flex-1 text-[13px] font-semibold text-foreground">
                    {section.title}
                  </span>
                  <span className="mr-1 text-[11px] text-text-tertiary">
                    {section.lessons.length} {tc('lessons')}
                  </span>
                  <button
                    type="button"
                    className="rounded p-1 text-text-quaternary opacity-0 transition-all hover:bg-secondary hover:text-foreground group-hover:opacity-100 [div:hover>&]:opacity-100"
                    onClick={(e) => {
                      e.stopPropagation()
                      setAddingLessonFor(section.globalId)
                    }}
                  >
                    <Plus className="size-3.5" />
                  </button>
                </div>

                {/* Lessons */}
                {expanded && (
                  <div className="ml-3 border-l border-border pl-3">
                    {section.lessons.map((lesson) => {
                      const typeKey = lesson.type.toLowerCase() as keyof typeof lessonTypeIcon
                      const Icon = lessonTypeIcon[typeKey] ?? BookOpen
                      const color = lessonTypeColor[typeKey] ?? 'text-muted-foreground'

                      return (
                        <div
                          key={lesson.globalId}
                          className="group flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-accent"
                        >
                          <GripVertical className="size-3 text-text-quaternary opacity-0 transition-opacity group-hover:opacity-100" />
                          <Icon className={cn('size-4 shrink-0', color)} />
                          <span className="flex-1 text-[13px] text-muted-foreground">
                            {lesson.title}
                          </span>
                          {lesson.isFree && (
                            <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400">
                              {t('lessonIsFree')}
                            </span>
                          )}
                          <span className="text-[11px] tabular-nums text-text-quaternary">
                            {formatDuration(lesson.duration)}
                          </span>
                        </div>
                      )
                    })}

                    {/* Add lesson button (inline) */}
                    {addingLessonFor !== section.globalId && (
                      <button
                        type="button"
                        onClick={() => setAddingLessonFor(section.globalId)}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-[13px] text-text-quaternary transition-colors hover:bg-accent hover:text-muted-foreground"
                      >
                        <Plus className="size-3.5" />
                        {t('addLesson')}
                      </button>
                    )}

                    {/* Add lesson form */}
                    {addingLessonFor === section.globalId && (
                      <>
                        <Separator className="my-2" />
                        <form
                          onSubmit={(e) => handleAddLesson(e, section.globalId)}
                          className="space-y-3 rounded-lg border border-dashed border-border bg-card p-3"
                        >
                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <Label className="text-[11px] text-text-tertiary">
                                {t('lessonTitle')}
                              </Label>
                              <Input
                                name="title"
                                required
                                className="h-8 text-sm"
                                autoFocus
                              />
                            </div>
                            <div className="space-y-1">
                              <Label className="text-[11px] text-text-tertiary">
                                {t('lessonType')}
                              </Label>
                              <Select name="type" defaultValue="video">
                                <SelectTrigger className="h-8 text-sm">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="video">
                                    <span className="flex items-center gap-1.5">
                                      <Play className="size-3 text-blue-400" />
                                      {t('video')}
                                    </span>
                                  </SelectItem>
                                  <SelectItem value="text">
                                    <span className="flex items-center gap-1.5">
                                      <FileText className="size-3 text-emerald-400" />
                                      {t('text')}
                                    </span>
                                  </SelectItem>
                                  <SelectItem value="quiz">
                                    <span className="flex items-center gap-1.5">
                                      <HelpCircle className="size-3 text-amber-400" />
                                      {t('quiz')}
                                    </span>
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <Label className="text-[11px] text-text-tertiary">
                              {t('lessonVideoUrl')}
                            </Label>
                            <Input name="videoUrl" className="h-8 text-sm" />
                          </div>

                          <div className="space-y-1">
                            <Label className="text-[11px] text-text-tertiary">
                              {t('lessonContent')}
                            </Label>
                            <Textarea
                              name="content"
                              rows={2}
                              className="resize-none text-sm"
                            />
                          </div>

                          <div className="flex items-end gap-3">
                            <div className="w-28 space-y-1">
                              <Label className="text-[11px] text-text-tertiary">
                                {t('lessonDuration')}
                              </Label>
                              <Input
                                name="duration"
                                type="number"
                                min={0}
                                className="h-8 text-sm"
                              />
                            </div>
                            <div className="flex items-center gap-2 pb-1">
                              <input
                                type="checkbox"
                                name="isFree"
                                id="isFree"
                                className="size-4 rounded border-border"
                              />
                              <Label
                                htmlFor="isFree"
                                className="text-[11px] text-text-tertiary"
                              >
                                {t('lessonIsFree')}
                              </Label>
                            </div>
                            <div className="ml-auto flex gap-2">
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="h-8"
                                onClick={() => setAddingLessonFor(null)}
                              >
                                {tc('cancel')}
                              </Button>
                              <Button
                                type="submit"
                                size="sm"
                                className="h-8"
                                disabled={savingLesson}
                              >
                                {savingLesson ? (
                                  <Loader2 className="mr-1 size-3.5 animate-spin" />
                                ) : (
                                  <Plus className="mr-1 size-3.5" />
                                )}
                                {t('addLesson')}
                              </Button>
                            </div>
                          </div>
                        </form>
                      </>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
