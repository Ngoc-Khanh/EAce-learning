'use client'

import { LESSON_ROUTE, LOGIN_ROUTE } from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n'
import { api } from '@/src/lib/services/api'
import type {
  ICreateReviewBodyDto,
  IEnrollCourseBodyDto,
  IGetCourseContentResponseDto,
} from '@/src/types/models'
import { CourseLevels } from '@/src/types/models'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@workspace/ui/components/accordion'
import { Separator } from '@workspace/ui/components/separator'
import { Textarea } from '@workspace/ui/components/textarea'
import { cn } from '@workspace/ui/lib/utils'
import {
  BookOpen,
  Clock,
  FileText,
  HelpCircle,
  Loader2,
  Play,
  Star,
  User,
} from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'

interface CourseDetail {
  globalId: string
  title: string
  slug: string
  description: string | null
  thumbnail: string | null
  price: number
  level: string
  category: { name: string; slug: string }
  instructor: {
    globalId: string
    firstName: string
    lastName: string
    avatar: string | null
  }
}

interface Review {
  globalId: string
  rating: number
  comment: string | null
  createdAt: string
  user: {
    globalId: string
    firstName: string
    lastName: string
    avatar: string | null
  }
}

interface ReviewsData {
  reviews: Review[]
  total: number
  page: number
  limit: number
  averageRating: number
  totalReviews: number
}

type Section = IGetCourseContentResponseDto['sections'][number]

const lessonTypeIcon = {
  video: Play,
  text: FileText,
  quiz: HelpCircle,
}

const levelColors: Record<string, string> = {
  [CourseLevels.BEGINNER]: 'bg-emerald-500/15 text-emerald-500',
  [CourseLevels.INTERMEDIATE]: 'bg-amber-500/15 text-amber-500',
  [CourseLevels.ADVANCED]: 'bg-rose-500/15 text-rose-500',
}

export default function CourseDetailPage() {
  const t = useTranslations('courses')
  const params = useParams()
  const slug = params.slug as string
  const { data: session } = useSession()
  const token = session?.user?.accessToken

  const [course, setCourse] = useState<CourseDetail | null>(null)
  const [sections, setSections] = useState<Section[]>([])
  const [reviews, setReviews] = useState<ReviewsData | null>(null)
  const [enrolling, setEnrolling] = useState(false)
  const [enrolled, setEnrolled] = useState(false)
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [submittingReview, setSubmittingReview] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      try {
        const [courseRes, contentRes] = await Promise.all([
          api.get<{ course: CourseDetail }>(`/eace-learning/courses/${slug}`),
          api.get<IGetCourseContentResponseDto>(
            `/eace-learning/courses/${slug}/content`
          ),
        ])
        if (courseRes.success && courseRes.data) {
          setCourse(courseRes.data.course)
          fetchReviews(courseRes.data.course.globalId)
        }
        if (contentRes.success && contentRes.data) {
          setSections(contentRes.data.sections)
        }
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [slug])

  const fetchReviews = async (courseGlobalId: string) => {
    const res = await api.get<ReviewsData>(
      `/eace-learning/reviews/courses/${courseGlobalId}`
    )
    if (res.success && res.data) setReviews(res.data)
  }

  const handleEnroll = async () => {
    if (!token || !course) return
    setEnrolling(true)
    try {
      const body: IEnrollCourseBodyDto = { courseGlobalId: course.globalId }
      const res = await api.post('/eace-learning/enrollments', body, { token })
      if (res.success) {
        setEnrolled(true)
        setMessage(t('enrollSuccess'))
      } else {
        if (res.message?.some((m) => m.includes('already'))) {
          setEnrolled(true)
          setMessage(t('alreadyEnrolled'))
        }
      }
    } catch {
      setEnrolled(true)
      setMessage(t('alreadyEnrolled'))
    } finally {
      setEnrolling(false)
    }
  }

  const handleSubmitReview = async () => {
    if (!token || !course) return
    setSubmittingReview(true)
    try {
      const body: ICreateReviewBodyDto = {
        courseGlobalId: course.globalId,
        rating,
        comment: comment || null,
      }
      const res = await api.post('/eace-learning/reviews', body, { token })
      if (res.success) {
        setComment('')
        fetchReviews(course.globalId)
      }
    } finally {
      setSubmittingReview(false)
    }
  }

  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  const totalLessons = sections.reduce((sum, s) => sum + s.lessons.length, 0)
  const totalDuration = sections.reduce(
    (sum, s) => sum + s.lessons.reduce((ls, l) => ls + l.duration, 0),
    0
  )
  const firstLesson = sections[0]?.lessons[0]

  const formatPrice = (price: number) =>
    price > 0 ? `${Math.round(price).toLocaleString('vi-VN')}đ` : t('free')

  if (isLoading) {
    return (
      <div className="flex grow items-center justify-center bg-background">
        <Loader2 className="size-5 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!course) {
    return (
      <div className="flex grow items-center justify-center bg-background">
        <p className="text-sm text-text-tertiary">{t('noResults')}</p>
      </div>
    )
  }

  return (
    <div className="flex grow flex-col overflow-y-auto bg-background">
      {/* Content */}
      <div className="grow px-8 py-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main */}
          <div className="lg:col-span-2">
            {/* Category */}
            <span className="text-xs font-medium text-text-tertiary">
              {course.category.name}
            </span>

            {/* Title */}
            <h1 className="mt-1 text-2xl font-bold text-foreground">
              {course.title}
            </h1>

            {/* Instructor */}
            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
              <User className="size-3.5" />
              {t('instructor')}: {course.instructor.firstName}{' '}
              {course.instructor.lastName}
            </p>

            {/* Meta */}
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-text-tertiary">
              <span className="flex items-center gap-1">
                <BookOpen className="size-3.5" />
                {totalLessons} {t('lessons')}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="size-3.5" />
                {formatDuration(totalDuration)} {t('totalDuration')}
              </span>
              <span
                className={cn(
                  'rounded-md px-2 py-0.5 text-xs font-medium',
                  levelColors[course.level] ||
                    'bg-secondary text-muted-foreground'
                )}
              >
                {t(course.level.toLowerCase() as 'beginner' | 'intermediate' | 'advanced')}
              </span>
              {reviews && reviews.totalReviews > 0 && (
                <span className="flex items-center gap-1">
                  <Star className="size-3.5 fill-yellow-400 text-yellow-400" />
                  {reviews.averageRating} ({reviews.totalReviews})
                </span>
              )}
            </div>

            {/* Description */}
            {course.description && (
              <div className="mt-6">
                <h2 className="mb-2 text-lg font-semibold text-foreground">
                  {t('description')}
                </h2>
                <p className="text-sm leading-relaxed whitespace-pre-wrap text-muted-foreground">
                  {course.description}
                </p>
              </div>
            )}

            {/* Course content */}
            <div className="mt-8">
              <h2 className="mb-3 text-lg font-semibold text-foreground">
                {t('courseContent')}
              </h2>
              <Accordion type="multiple" className="w-full">
                {sections.map((section) => (
                  <AccordionItem
                    key={section.globalId}
                    value={section.globalId}
                  >
                    <AccordionTrigger>
                      <div className="flex items-center gap-2">
                        <span>{section.title}</span>
                        <span className="text-xs text-text-tertiary">
                          ({t('lessonCount', { count: section.lessons.length })}
                          )
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-1">
                        {section.lessons.map((lesson) => {
                          const Icon =
                            lessonTypeIcon[
                              lesson.type.toLowerCase() as keyof typeof lessonTypeIcon
                            ] ?? Play
                          return (
                            <li
                              key={lesson.globalId}
                              className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-accent"
                            >
                              <div className="flex items-center gap-2">
                                <Icon className="size-4 text-text-tertiary" />
                                <span className="text-sm text-foreground">
                                  {lesson.title}
                                </span>
                                {lesson.isFree && (
                                  <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-500">
                                    {t('free')}
                                  </span>
                                )}
                              </div>
                              <span className="text-xs text-text-tertiary tabular-nums">
                                {formatDuration(lesson.duration)}
                              </span>
                            </li>
                          )
                        })}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Reviews */}
            <Separator className="my-8" />
            <h2 className="mb-4 text-lg font-semibold text-foreground">
              {t('review')}
            </h2>

            {token && enrolled && (
              <div className="mb-6 rounded-xl border border-border bg-card p-4">
                <div className="mb-3 flex items-center gap-2">
                  <span className="text-sm font-medium text-foreground">
                    {t('rating')}:
                  </span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                    >
                      <Star
                        className={cn(
                          'size-5',
                          star <= rating
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-text-quaternary'
                        )}
                      />
                    </button>
                  ))}
                </div>
                <Textarea
                  placeholder={t('reviewPlaceholder')}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="mb-3 resize-none"
                  rows={3}
                />
                <button
                  type="button"
                  onClick={handleSubmitReview}
                  disabled={submittingReview}
                  className="h-8 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
                >
                  {submittingReview ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    t('submitReview')
                  )}
                </button>
              </div>
            )}

            {reviews && reviews.reviews.length > 0 ? (
              <div className="space-y-3">
                {reviews.reviews.map((review) => (
                  <div
                    key={review.globalId}
                    className="rounded-xl border border-border bg-card p-4"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground">
                          {review.user.firstName} {review.user.lastName}
                        </span>
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={cn(
                                'size-3.5',
                                star <= review.rating
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-text-quaternary'
                              )}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-[11px] text-text-tertiary">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    {review.comment && (
                      <p className="text-sm text-muted-foreground">
                        {review.comment}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-text-tertiary">{t('noReviews')}</p>
            )}
          </div>

          {/* Sidebar card */}
          <div>
            <div className="sticky top-16 rounded-xl border border-border bg-card p-5">
              {course.thumbnail && (
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="mb-4 aspect-video w-full rounded-lg object-cover"
                />
              )}
              <div className="mb-4 text-2xl font-bold text-primary">
                {formatPrice(course.price)}
              </div>

              {message && (
                <p className="mb-3 text-sm text-emerald-500">{message}</p>
              )}

              {!token ? (
                <Link
                  href={LOGIN_ROUTE}
                  className="flex h-10 w-full items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  {t('loginToEnroll')}
                </Link>
              ) : enrolled ? (
                firstLesson ? (
                  <Link
                    href={LESSON_ROUTE(slug, firstLesson.globalId)}
                    className="flex h-10 w-full items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    {t('startLearning')}
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="h-10 w-full rounded-lg bg-secondary text-sm font-medium text-muted-foreground"
                  >
                    {t('enrolled')}
                  </button>
                )
              ) : (
                <button
                  type="button"
                  onClick={handleEnroll}
                  disabled={enrolling}
                  className="h-10 w-full rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
                >
                  {enrolling ? t('enrolling') : t('enrollNow')}
                </button>
              )}

              <Separator className="my-4" />

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>{t('lessons')}</span>
                  <span className="text-foreground tabular-nums">
                    {totalLessons}
                  </span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>{t('totalDuration')}</span>
                  <span className="text-foreground tabular-nums">
                    {formatDuration(totalDuration)}
                  </span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>{t('level')}</span>
                  <span
                    className={cn(
                      'rounded-md px-2 py-0.5 text-xs font-medium',
                      levelColors[course.level] || 'text-foreground'
                    )}
                  >
                    {t(course.level.toLowerCase() as 'beginner' | 'intermediate' | 'advanced')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
