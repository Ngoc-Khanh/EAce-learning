'use client'

import { useAppContext } from '@/src/components/layouts/apps/providers/app-context'
import { cn } from '@workspace/ui/lib/utils'
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
  Play,
} from 'lucide-react'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { LESSON_ROUTE } from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n'
import { api } from '@/src/lib/services/api'

interface CourseDetail {
  globalId: string
  title: string
  slug: string
  description: string | null
  thumbnail: string | null
  level: string
  category: { name: string; slug: string }
  instructor: { firstName: string; lastName: string }
}

interface Lesson {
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
  lessons: Lesson[]
}

interface LessonProgress {
  globalId: string
  title: string
  completed: boolean
  completedAt: string | null
}

interface CourseProgress {
  totalLessons: number
  completedLessons: number
  progress: number
  lessons: LessonProgress[]
}

export default function MyCourseDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { userInfo } = useAppContext()

  const [course, setCourse] = useState<CourseDetail | null>(null)
  const [sections, setSections] = useState<Section[]>([])
  const [progress, setProgress] = useState<CourseProgress | null>(null)
  const [expandedSections, setExpandedSections] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      try {
        const [courseRes, contentRes] = await Promise.all([
          api.get<{ course: CourseDetail }>(
            `/eace-learning/courses/${slug}`,
          ),
          api.get<{ sections: Section[] }>(
            `/eace-learning/courses/${slug}/content`,
          ),
        ])

        if (courseRes.success && courseRes.data) {
          setCourse(courseRes.data.course)

          const progressRes = await api.get<CourseProgress>(
            `/eace-learning/progress/courses/${courseRes.data.course.globalId}`,
            { token: userInfo.accessToken },
          )
          if (progressRes.success && progressRes.data) {
            setProgress(progressRes.data)
          }
        }
        if (contentRes.success && contentRes.data) {
          setSections(contentRes.data.sections)
          setExpandedSections(
            contentRes.data.sections.map((s) => s.globalId),
          )
        }
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [slug, userInfo.accessToken])

  const completedSet = new Set(
    progress?.lessons.filter((l) => l.completed).map((l) => l.globalId) ?? [],
  )

  const nextLesson = sections
    .flatMap((s) => s.lessons)
    .find((l) => !completedSet.has(l.globalId))

  const toggleSection = (id: string) => {
    setExpandedSections((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    )
  }

  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  const getProgressColor = (p: number) => {
    if (p < 30) return 'from-[#EF4444] to-[#F97316]'
    if (p < 70) return 'from-[#F59E0B] to-[#EAB308]'
    if (p < 100) return 'from-[#22C55E] to-[#4ADE80]'
    return 'from-[#10B981] to-[#34D399]'
  }

  if (isLoading) {
    return (
      <div className="bg-background flex h-0 grow items-center justify-center">
        <div className="text-text-tertiary text-sm">Đang tải...</div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="bg-background flex h-0 grow items-center justify-center">
        <div className="text-text-tertiary text-sm">
          Không tìm thấy khoá học
        </div>
      </div>
    )
  }

  const totalDuration = sections.reduce(
    (sum, s) => sum + s.lessons.reduce((ls, l) => ls + l.duration, 0),
    0,
  )

  return (
    <div className="bg-background flex h-0 shrink-0 grow flex-col overflow-y-auto">
      {/* Course header */}
      <div className="border-b border-border px-12 py-6">
        <div className="flex items-start gap-6">
          <div className="bg-secondary flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl">
            {course.thumbnail ? (
              <img
                src={course.thumbnail}
                alt={course.title}
                className="size-full object-cover"
              />
            ) : (
              <BookOpen className="text-muted-foreground size-7" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-text-tertiary mb-1 text-xs font-medium">
              {course.category.name} · {course.level}
            </div>
            <h1 className="text-foreground mb-2 text-xl font-bold">
              {course.title}
            </h1>
            <div className="text-text-tertiary flex flex-wrap items-center gap-4 text-xs">
              <span>
                {course.instructor.firstName} {course.instructor.lastName}
              </span>
              <span className="flex items-center gap-1">
                <BookOpen className="size-3.5" />
                {progress?.totalLessons ?? 0} bài học
              </span>
              <span className="flex items-center gap-1">
                <Clock className="size-3.5" />
                {formatDuration(totalDuration)}
              </span>
            </div>
          </div>

          {nextLesson && (
            <Link
              href={`${LESSON_ROUTE(slug, nextLesson.globalId)}?from=my-courses`}
              className="bg-primary hover:bg-primary/90 flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors"
            >
              <Play className="size-4" />
              Tiếp tục học
            </Link>
          )}
        </div>

        {progress && (
          <div className="mt-5">
            <div className="text-text-tertiary mb-1.5 flex items-center justify-between text-xs">
              <span>
                {progress.completedLessons}/{progress.totalLessons} bài học
                hoàn thành
              </span>
              <span className="tabular-nums font-medium">
                {progress.progress}%
              </span>
            </div>
            <div className="bg-secondary h-2 w-full overflow-hidden rounded-full">
              <div
                className={cn(
                  'h-full rounded-full bg-linear-to-r transition-all duration-500',
                  getProgressColor(progress.progress),
                )}
                style={{ width: `${Math.max(progress.progress, 1)}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Sections & Lessons */}
      <div className="px-12 py-6">
        <h2 className="text-foreground mb-4 text-sm font-semibold">
          Nội dung khoá học
        </h2>
        <div className="space-y-1">
          {sections.map((section) => {
            const expanded = expandedSections.includes(section.globalId)
            const sectionLessons = section.lessons
            const completedInSection = sectionLessons.filter((l) =>
              completedSet.has(l.globalId),
            ).length

            return (
              <div key={section.globalId}>
                <div
                  onClick={() => toggleSection(section.globalId)}
                  className="hover:bg-accent flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2.5 transition-colors"
                >
                  {expanded ? (
                    <ChevronDown className="text-text-tertiary size-4" />
                  ) : (
                    <ChevronRight className="text-text-tertiary size-4" />
                  )}
                  <span className="text-foreground flex-1 text-[13px] font-semibold">
                    {section.title}
                  </span>
                  <span className="text-text-tertiary text-[11px]">
                    {completedInSection}/{sectionLessons.length}
                  </span>
                </div>

                {expanded && (
                  <div className="border-border ml-3 border-l pl-3">
                    {sectionLessons.map((lesson) => {
                      const done = completedSet.has(lesson.globalId)
                      return (
                        <Link
                          key={lesson.globalId}
                          href={`${LESSON_ROUTE(slug, lesson.globalId)}?from=my-courses`}
                          className={cn(
                            'hover:bg-accent group flex items-center gap-3 rounded-lg px-3 py-2 transition-colors',
                            done && 'opacity-70',
                          )}
                        >
                          {done ? (
                            <CheckCircle2 className="size-4 shrink-0 text-[#4ADE80]" />
                          ) : (
                            <Circle className="text-border-hover group-hover:text-text-tertiary size-4 shrink-0" />
                          )}
                          <span
                            className={cn(
                              'text-muted-foreground group-hover:text-foreground flex-1 text-[13px]',
                              done && 'line-through',
                            )}
                          >
                            {lesson.title}
                          </span>
                          <span className="text-text-quaternary tabular-nums text-[11px]">
                            {formatDuration(lesson.duration)}
                          </span>
                        </Link>
                      )
                    })}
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
