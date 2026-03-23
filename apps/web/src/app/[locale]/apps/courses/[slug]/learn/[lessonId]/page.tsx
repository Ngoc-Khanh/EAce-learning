'use client'

import DOMPurify from 'dompurify'
import { Button } from '@workspace/ui/components/button'
import { Card, CardContent } from '@workspace/ui/components/card'
import { Progress } from '@workspace/ui/components/progress'
import { Separator } from '@workspace/ui/components/separator'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  FileText,
  HelpCircle,
  Play,
} from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { COURSE_DETAIL_ROUTE, LESSON_ROUTE } from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n'
import { api } from '@/src/lib/services/api'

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
}

export default function LessonPage() {
  const t = useTranslations('courses')
  const params = useParams()
  const router = useRouter()
  const slug = params.slug as string
  const lessonId = params.lessonId as string
  const { data: session } = useSession()
  const token = session?.user?.accessToken

  const [lesson, setLesson] = useState<LessonDetail | null>(null)
  const [sections, setSections] = useState<Section[]>([])
  const [progressData, setProgressData] = useState<ProgressData | null>(null)
  const [completing, setCompleting] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)

  // Flatten all lessons for prev/next navigation
  const allLessons = sections.flatMap((s) => s.lessons)
  const currentIndex = allLessons.findIndex((l) => l.globalId === lessonId)
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null
  const nextLesson =
    currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null

  useEffect(() => {
    const fetchData = async () => {
      const [lessonRes, contentRes] = await Promise.all([
        api.get<{ lesson: LessonDetail }>(
          `/eace-learning/lessons/${lessonId}`,
          { token }
        ),
        api.get<{ sections: Section[] }>(
          `/eace-learning/courses/${slug}/content`
        ),
      ])
      if (lessonRes.success && lessonRes.data) {
        setLesson(lessonRes.data.lesson)
      }
      if (contentRes.success && contentRes.data) {
        setSections(contentRes.data.sections)
      }
    }
    fetchData()
  }, [lessonId, slug])

  // Fetch progress
  useEffect(() => {
    if (!token) return
    // We need course globalId - fetch it from course detail
    const fetchProgress = async () => {
      const courseRes = await api.get<{ course: { globalId: string } }>(
        `/eace-learning/courses/${slug}`,
        { token }
      )
      if (courseRes.success && courseRes.data) {
        const progRes = await api.get<ProgressData>(
          `/eace-learning/progress/courses/${courseRes.data.course.globalId}`,
          { token }
        )
        if (progRes.success && progRes.data) {
          setProgressData(progRes.data)
          const lessonProg = progRes.data.lessons.find(
            (l) => l.globalId === lessonId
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
        { token }
      )
      if (res.success) {
        setIsCompleted(true)
        if (res.data && progressData) {
          setProgressData({
            ...progressData,
            progress: res.data.courseProgress,
            completedLessons: progressData.completedLessons + 1,
          })
        }
      }
    } finally {
      setCompleting(false)
    }
  }

  const getYouTubeEmbedUrl = (url: string) => {
    const match = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([^&?/]+)/
    )
    return match ? `https://www.youtube.com/embed/${match[1]}` : url
  }

  if (!lesson)
    return <p className="p-8 text-muted-foreground">{t('loading')}</p>

  return (
    <div className="mx-auto max-w-7xl px-4 py-4">
      {/* Top bar */}
      <div className="mb-4 flex items-center justify-between">
        <Link
          href={COURSE_DETAIL_ROUTE(slug)}
          className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="size-4" />
          {t('backToCourse')}
        </Link>
        {progressData && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">
              {t('courseProgress')}: {progressData.progress}%
            </span>
            <Progress value={progressData.progress} className="h-2 w-32" />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Main content */}
        <div className="lg:col-span-3">
          {/* Video */}
          {lesson.type === 'video' && lesson.videoUrl && (
            <div className="mb-6 aspect-video w-full overflow-hidden rounded-lg bg-black">
              <iframe
                src={getYouTubeEmbedUrl(lesson.videoUrl)}
                className="size-full"
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              />
            </div>
          )}

          {/* Lesson title + actions */}
          <div className="mb-4 flex items-start justify-between gap-4">
            <h1 className="text-2xl font-bold">{lesson.title}</h1>
            <Button
              onClick={handleComplete}
              disabled={completing || isCompleted}
              variant={isCompleted ? 'outline' : 'default'}
              className="shrink-0"
            >
              <CheckCircle2
                className={`mr-2 size-4 ${isCompleted ? 'text-green-500' : ''}`}
              />
              {isCompleted ? t('lessonCompleted') : t('markComplete')}
            </Button>
          </div>

          {/* Text content */}
          {lesson.content && (
            <div className="prose prose-neutral dark:prose-invert max-w-none">
              <div
                className="whitespace-pre-wrap"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(lesson.content),
                }}
              />
            </div>
          )}

          {/* Navigation */}
          <Separator className="my-6" />
          <div className="flex justify-between">
            {prevLesson ? (
              <Button
                variant="outline"
                onClick={() =>
                  router.push(LESSON_ROUTE(slug, prevLesson.globalId))
                }
              >
                <ArrowLeft className="mr-2 size-4" />
                {t('prevLesson')}
              </Button>
            ) : (
              <div />
            )}
            {nextLesson ? (
              <Button
                onClick={() =>
                  router.push(LESSON_ROUTE(slug, nextLesson.globalId))
                }
              >
                {t('nextLesson')}
                <ArrowRight className="ml-2 size-4" />
              </Button>
            ) : (
              <div />
            )}
          </div>
        </div>

        {/* Sidebar - lesson list */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="p-0">
              {sections.map((section) => (
                <div key={section.globalId}>
                  <div className="bg-muted/50 px-4 py-2 text-sm font-semibold">
                    {section.title}
                  </div>
                  <ul>
                    {section.lessons.map((sLesson) => {
                      const Icon =
                        lessonTypeIcon[
                          sLesson.type as keyof typeof lessonTypeIcon
                        ] ?? BookOpen
                      const isCurrent = sLesson.globalId === lessonId
                      const lessonCompleted = progressData?.lessons.find(
                        (l) => l.globalId === sLesson.globalId
                      )?.completed
                      return (
                        <li key={sLesson.globalId}>
                          <button
                            type="button"
                            onClick={() =>
                              router.push(
                                LESSON_ROUTE(slug, sLesson.globalId)
                              )
                            }
                            className={`flex w-full items-center gap-2 px-4 py-2 text-left text-sm transition-colors hover:bg-muted ${isCurrent ? 'bg-primary/10 font-medium text-primary' : ''}`}
                          >
                            {lessonCompleted ? (
                              <CheckCircle2 className="size-4 shrink-0 text-green-500" />
                            ) : (
                              <Icon className="size-4 shrink-0 text-muted-foreground" />
                            )}
                            <span className="line-clamp-1">
                              {sLesson.title}
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
