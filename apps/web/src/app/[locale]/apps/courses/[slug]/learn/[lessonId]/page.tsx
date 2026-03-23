'use client'

import DOMPurify from 'dompurify'
import { cn } from '@workspace/ui/lib/utils'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  FileText,
  HelpCircle,
  Loader2,
  Play,
} from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { useParams, useSearchParams } from 'next/navigation'
import { useRouter } from '@/src/lib/i18n/routing'
import { useEffect, useState } from 'react'
import {
  COURSE_DETAIL_ROUTE,
  LESSON_ROUTE,
  MY_COURSE_DETAIL_ROUTE,
} from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n'
import { api } from '@/src/lib/services/api'
import { toast } from 'sonner'
import { QuizPlayer } from './_components/quiz-player'

interface LessonDetail {
  globalId: string
  title: string
  content: string | null
  videoUrl: string | null
  duration: number
  type: string
  isFree: boolean
}

interface SectionLesson {
  globalId: string
  title: string
  duration: number
  order: number
  type: string
  isFree: boolean
}

interface Section {
  globalId: string
  title: string
  order: number
  lessons: SectionLesson[]
}

interface ProgressData {
  totalLessons: number
  completedLessons: number
  progress: number
  lessons: {
    globalId: string
    title: string
    completed: boolean
    completedAt: string | null
  }[]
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

export default function LessonPage() {
  const t = useTranslations('courses')
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()
  const slug = params.slug as string
  const lessonId = params.lessonId as string
  const isFromMyCourses = searchParams.get('from') === 'my-courses'
  const fromParam = isFromMyCourses ? '?from=my-courses' : ''
  const { data: session } = useSession()
  const token = session?.user?.accessToken

  const [lesson, setLesson] = useState<LessonDetail | null>(null)
  const [sections, setSections] = useState<Section[]>([])
  const [progressData, setProgressData] = useState<ProgressData | null>(null)
  const [completing, setCompleting] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  const [expandedSections, setExpandedSections] = useState<string[]>([])

  const allLessons = sections.flatMap((s) => s.lessons)
  const currentIndex = allLessons.findIndex((l) => l.globalId === lessonId)
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null
  const nextLesson =
    currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null

  const completedSet = new Set(
    progressData?.lessons.filter((l) => l.completed).map((l) => l.globalId) ??
      [],
  )

  useEffect(() => {
    const fetchData = async () => {
      const [lessonRes, contentRes] = await Promise.all([
        api.get<{ lesson: LessonDetail }>(
          `/eace-learning/lessons/${lessonId}`,
          { token },
        ),
        api.get<{ sections: Section[] }>(
          `/eace-learning/courses/${slug}/content`,
        ),
      ])
      if (lessonRes.success && lessonRes.data) {
        setLesson(lessonRes.data.lesson)
      }
      if (contentRes.success && contentRes.data) {
        setSections(contentRes.data.sections)
        // Auto-expand section containing current lesson
        const currentSection = contentRes.data.sections.find((s) =>
          s.lessons.some((l) => l.globalId === lessonId),
        )
        if (currentSection) {
          setExpandedSections((prev) =>
            prev.includes(currentSection.globalId)
              ? prev
              : [...prev, currentSection.globalId],
          )
        }
      }
    }
    fetchData()
  }, [lessonId, slug])

  useEffect(() => {
    if (!token) return
    const fetchProgress = async () => {
      const courseRes = await api.get<{ course: { globalId: string } }>(
        `/eace-learning/courses/${slug}`,
        { token },
      )
      if (courseRes.success && courseRes.data) {
        const progRes = await api.get<ProgressData>(
          `/eace-learning/progress/courses/${courseRes.data.course.globalId}`,
          { token },
        )
        if (progRes.success && progRes.data) {
          setProgressData(progRes.data)
          const lessonProg = progRes.data.lessons.find(
            (l) => l.globalId === lessonId,
          )
          setIsCompleted(lessonProg?.completed ?? false)
        }
      }
    }
    fetchProgress()
  }, [token, lessonId, slug])

  const handleComplete = async () => {
    if (!token) return
    setCompleting(true)
    try {
      const res = await api.post<{ courseProgress: number }>(
        '/eace-learning/progress/complete',
        { lessonGlobalId: lessonId },
        { token },
      )
      if (res.success) {
        setIsCompleted(true)
        toast.success(t('lessonCompleted'))
        if (res.data && progressData) {
          setProgressData({
            ...progressData,
            progress: res.data.courseProgress,
            completedLessons: progressData.completedLessons + 1,
            lessons: progressData.lessons.map((l) =>
              l.globalId === lessonId
                ? { ...l, completed: true, completedAt: new Date().toISOString() }
                : l,
            ),
          })
        }
      }
    } finally {
      setCompleting(false)
    }
  }

  const getYouTubeEmbedUrl = (url: string) => {
    const match = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([^&?/]+)/,
    )
    return match ? `https://www.youtube.com/embed/${match[1]}` : url
  }

  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  const toggleSection = (id: string) => {
    setExpandedSections((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    )
  }

  const getProgressColor = (p: number) => {
    if (p < 30) return 'from-[#EF4444] to-[#F97316]'
    if (p < 70) return 'from-[#F59E0B] to-[#EAB308]'
    if (p < 100) return 'from-[#22C55E] to-[#4ADE80]'
    return 'from-[#10B981] to-[#34D399]'
  }

  if (!lesson) {
    return (
      <div className="flex grow items-center justify-center bg-background">
        <Loader2 className="size-5 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="flex shrink-0 grow overflow-hidden bg-background">
      {/* ── Sidebar ──────────────────────────────────────── */}
      <div className="flex w-72 shrink-0 flex-col border-r border-border">
        {/* Back + progress header */}
        <div className="border-b border-border px-4 py-3">
          <Link
            href={
              isFromMyCourses
                ? MY_COURSE_DETAIL_ROUTE(slug)
                : COURSE_DETAIL_ROUTE(slug)
            }
            className="mb-3 inline-flex items-center gap-1.5 text-xs font-medium text-text-tertiary transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            {t('backToCourse')}
          </Link>
          {progressData && (
            <div>
              <div className="mb-1.5 flex items-center justify-between text-[11px] text-text-tertiary">
                <span>
                  {progressData.completedLessons}/{progressData.totalLessons}{' '}
                  {t('lessons')}
                </span>
                <span className="tabular-nums font-medium">
                  {progressData.progress}%
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className={cn(
                    'h-full rounded-full bg-linear-to-r transition-all duration-500',
                    getProgressColor(progressData.progress),
                  )}
                  style={{
                    width: `${Math.max(progressData.progress, 1)}%`,
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Sections & lessons nav */}
        <div className="flex-1 overflow-y-auto py-2">
          {sections.map((section) => {
            const expanded = expandedSections.includes(section.globalId)
            const completedInSection = section.lessons.filter((l) =>
              completedSet.has(l.globalId),
            ).length

            return (
              <div key={section.globalId}>
                <div
                  onClick={() => toggleSection(section.globalId)}
                  className="flex cursor-pointer items-center gap-2 px-4 py-2 transition-colors hover:bg-accent"
                >
                  {expanded ? (
                    <ChevronDown className="size-3.5 text-text-tertiary" />
                  ) : (
                    <ChevronRight className="size-3.5 text-text-tertiary" />
                  )}
                  <span className="flex-1 text-xs font-semibold text-foreground">
                    {section.title}
                  </span>
                  <span className="text-[10px] tabular-nums text-text-quaternary">
                    {completedInSection}/{section.lessons.length}
                  </span>
                </div>

                {expanded && (
                  <div className="pb-1">
                    {section.lessons.map((sLesson) => {
                      const isCurrent = sLesson.globalId === lessonId
                      const done = completedSet.has(sLesson.globalId)
                      const typeKey =
                        sLesson.type.toLowerCase() as keyof typeof lessonTypeIcon
                      const Icon = lessonTypeIcon[typeKey] ?? BookOpen
                      const color =
                        lessonTypeColor[typeKey] ?? 'text-muted-foreground'

                      return (
                        <button
                          key={sLesson.globalId}
                          type="button"
                          onClick={() =>
                            router.push(
                              `${LESSON_ROUTE(slug, sLesson.globalId)}${fromParam}`,
                            )
                          }
                          className={cn(
                            'flex w-full items-center gap-2.5 px-4 py-1.5 text-left transition-colors hover:bg-accent',
                            isCurrent && 'bg-accent',
                          )}
                        >
                          {done ? (
                            <CheckCircle2 className="size-3.5 shrink-0 text-[#4ADE80]" />
                          ) : isCurrent ? (
                            <Play className="size-3.5 shrink-0 text-primary" />
                          ) : (
                            <Circle className="size-3.5 shrink-0 text-text-quaternary" />
                          )}
                          <span
                            className={cn(
                              'flex-1 truncate text-xs',
                              isCurrent
                                ? 'font-medium text-foreground'
                                : done
                                  ? 'text-text-tertiary line-through'
                                  : 'text-muted-foreground',
                            )}
                          >
                            {sLesson.title}
                          </span>
                          <span className="shrink-0 text-[10px] tabular-nums text-text-quaternary">
                            {formatDuration(sLesson.duration)}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* ── Main content ─────────────────────────────────── */}
      <div className="flex flex-1 flex-col overflow-y-auto">
        {/* Video player */}
        {lesson.type === 'video' && lesson.videoUrl && (
          <div className="aspect-video w-full shrink-0 bg-black">
            <iframe
              src={getYouTubeEmbedUrl(lesson.videoUrl)}
              className="size-full"
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            />
          </div>
        )}

        {/* Lesson header + content */}
        <div className="flex-1 px-8 py-6">
          {/* Title bar */}
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <div className="mb-1 flex items-center gap-2">
                {(() => {
                  const typeKey =
                    lesson.type.toLowerCase() as keyof typeof lessonTypeIcon
                  const Icon = lessonTypeIcon[typeKey] ?? BookOpen
                  const color =
                    lessonTypeColor[typeKey] ?? 'text-muted-foreground'
                  return <Icon className={cn('size-4', color)} />
                })()}
                <span className="text-xs font-medium uppercase tracking-wider text-text-quaternary">
                  {t('lesson')} {currentIndex + 1}/{allLessons.length}
                </span>
              </div>
              <h1 className="text-xl font-bold text-foreground">
                {lesson.title}
              </h1>
            </div>

            <button
              type="button"
              onClick={handleComplete}
              disabled={completing || isCompleted}
              className={cn(
                'flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                isCompleted
                  ? 'bg-[#4ADE80]/10 text-[#4ADE80]'
                  : 'bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50',
              )}
            >
              {completing ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <CheckCircle2 className="size-4" />
              )}
              {isCompleted ? t('lessonCompleted') : t('markComplete')}
            </button>
          </div>

          {/* Quiz content */}
          {lesson.type.toUpperCase() === 'QUIZ' && lesson.content && (
            <QuizPlayer quizGlobalId={lesson.content} token={token} />
          )}

          {/* Text content */}
          {lesson.type.toUpperCase() !== 'QUIZ' && lesson.content && (
            <div className="prose prose-neutral dark:prose-invert max-w-none text-sm leading-relaxed">
              <div
                className="whitespace-pre-wrap"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(lesson.content),
                }}
              />
            </div>
          )}

          {/* Prev / Next navigation */}
          <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
            {prevLesson ? (
              <button
                type="button"
                onClick={() =>
                  router.push(`${LESSON_ROUTE(slug, prevLesson.globalId)}${fromParam}`)
                }
                className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-border-hover hover:text-foreground"
              >
                <ArrowLeft className="size-4" />
                <div className="text-left">
                  <div className="text-[10px] text-text-quaternary">
                    {t('prevLesson')}
                  </div>
                  <div className="max-w-40 truncate">{prevLesson.title}</div>
                </div>
              </button>
            ) : (
              <div />
            )}
            {nextLesson ? (
              <button
                type="button"
                onClick={() =>
                  router.push(`${LESSON_ROUTE(slug, nextLesson.globalId)}${fromParam}`)
                }
                className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-border-hover hover:text-foreground"
              >
                <div className="text-right">
                  <div className="text-[10px] text-text-quaternary">
                    {t('nextLesson')}
                  </div>
                  <div className="max-w-40 truncate">{nextLesson.title}</div>
                </div>
                <ArrowRight className="size-4" />
              </button>
            ) : (
              <div />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
