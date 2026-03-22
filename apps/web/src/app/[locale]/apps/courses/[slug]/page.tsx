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
import { Separator } from '@workspace/ui/components/separator'
import { Textarea } from '@workspace/ui/components/textarea'
import {
  BookOpen,
  Clock,
  Play,
  Star,
  FileText,
  HelpCircle,
} from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { LESSON_ROUTE, LOGIN_ROUTE } from 'src/lib/consts/routes'
import { Link } from 'src/lib/i18n'
import { api } from 'src/lib/services/api'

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

const lessonTypeIcon = {
  video: Play,
  text: FileText,
  quiz: HelpCircle,
}

export default function CourseDetailPage() {
  const t = useTranslations('courses')
  const params = useParams()
  const slug = params.slug as string
  const { data: session } = useSession()
  const token = (session?.user as any)?.accessToken

  const [course, setCourse] = useState<CourseDetail | null>(null)
  const [sections, setSections] = useState<Section[]>([])
  const [reviews, setReviews] = useState<ReviewsData | null>(null)
  const [enrolling, setEnrolling] = useState(false)
  const [enrolled, setEnrolled] = useState(false)
  const [message, setMessage] = useState('')

  // Review form
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [submittingReview, setSubmittingReview] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      const [courseRes, contentRes] = await Promise.all([
        api.get<{ course: CourseDetail }>(`/eace-learning/courses/${slug}`),
        api.get<{ sections: Section[] }>(
          `/eace-learning/courses/${slug}/content`
        ),
      ])
      if (courseRes.success && courseRes.data) {
        setCourse(courseRes.data.course)
        // Fetch reviews
        fetchReviews(courseRes.data.course.globalId)
      }
      if (contentRes.success && contentRes.data) {
        setSections(contentRes.data.sections)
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
      const res = await api.post(
        '/eace-learning/enrollments',
        { courseGlobalId: course.globalId },
        { token }
      )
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
      const res = await api.post(
        '/eace-learning/reviews',
        {
          courseGlobalId: course.globalId,
          rating,
          comment: comment || null,
        },
        { token }
      )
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

  // Get first lesson for "Start learning" link
  const firstLesson = sections[0]?.lessons[0]

  if (!course)
    return <p className="p-8 text-muted-foreground">{t('loading')}</p>

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2">
          <div className="mb-2 text-sm text-muted-foreground">
            {course.category.name}
          </div>
          <h1 className="mb-4 text-3xl font-bold">{course.title}</h1>
          <p className="mb-2 text-muted-foreground">
            {t('instructor')}: {course.instructor.firstName}{' '}
            {course.instructor.lastName}
          </p>
          <div className="mb-6 flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <BookOpen className="size-4" />
              {totalLessons} {t('lessons')}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="size-4" />
              {formatDuration(totalDuration)} {t('totalDuration')}
            </span>
            <Badge variant="secondary" className="capitalize">
              {t(course.level as any)}
            </Badge>
            {reviews && reviews.totalReviews > 0 && (
              <span className="flex items-center gap-1">
                <Star className="size-4 fill-yellow-400 text-yellow-400" />
                {reviews.averageRating} ({reviews.totalReviews})
              </span>
            )}
          </div>

          {course.description && (
            <div className="mb-8">
              <h2 className="mb-2 text-xl font-semibold">{t('description')}</h2>
              <p className="whitespace-pre-wrap text-muted-foreground">
                {course.description}
              </p>
            </div>
          )}

          {/* Course content */}
          <h2 className="mb-4 text-xl font-semibold">{t('courseContent')}</h2>
          <Accordion type="multiple" className="mb-8 w-full">
            {sections.map((section) => (
              <AccordionItem key={section.globalId} value={section.globalId}>
                <AccordionTrigger>
                  <div className="flex items-center gap-2">
                    <span>{section.title}</span>
                    <span className="text-xs text-muted-foreground">
                      ({t('lessonCount', { count: section.lessons.length })})
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-1">
                    {section.lessons.map((lesson) => {
                      const Icon =
                        lessonTypeIcon[
                          lesson.type as keyof typeof lessonTypeIcon
                        ] ?? Play
                      return (
                        <li
                          key={lesson.globalId}
                          className="flex items-center justify-between rounded-md px-3 py-2 hover:bg-muted"
                        >
                          <div className="flex items-center gap-2">
                            <Icon className="size-4 text-muted-foreground" />
                            <span>{lesson.title}</span>
                            {lesson.isFree && (
                              <Badge
                                variant="outline"
                                className="text-green-600"
                              >
                                Free
                              </Badge>
                            )}
                          </div>
                          <span className="text-sm text-muted-foreground">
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

          {/* Reviews */}
          <Separator className="my-8" />
          <h2 className="mb-4 text-xl font-semibold">{t('review')}</h2>

          {/* Write review */}
          {token && enrolled && (
            <Card className="mb-6">
              <CardContent className="space-y-4 pt-6">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{t('rating')}:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                    >
                      <Star
                        className={`size-5 ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`}
                      />
                    </button>
                  ))}
                </div>
                <Textarea
                  placeholder={t('reviewPlaceholder')}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
                <Button
                  onClick={handleSubmitReview}
                  disabled={submittingReview}
                >
                  {t('submitReview')}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Reviews list */}
          {reviews && reviews.reviews.length > 0 ? (
            <div className="space-y-4">
              {reviews.reviews.map((review) => (
                <Card key={review.globalId}>
                  <CardContent className="pt-6">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">
                          {review.user.firstName} {review.user.lastName}
                        </span>
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`size-4 ${star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    {review.comment && (
                      <p className="text-sm text-muted-foreground">
                        {review.comment}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">{t('noReviews')}</p>
          )}
        </div>

        {/* Sidebar */}
        <div>
          <Card className="sticky top-20">
            {course.thumbnail && (
              <img
                src={course.thumbnail}
                alt={course.title}
                className="aspect-video w-full rounded-t-lg object-cover"
              />
            )}
            <CardHeader>
              <CardTitle className="text-2xl text-primary">
                {course.price > 0
                  ? `${Math.round(course.price).toLocaleString('vi-VN')}đ`
                  : t('free')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {message && (
                <p className="text-sm text-green-600">{message}</p>
              )}
              {!token ? (
                <Button asChild className="w-full" size="lg">
                  <Link href={LOGIN_ROUTE}>{t('loginToEnroll')}</Link>
                </Button>
              ) : enrolled ? (
                firstLesson ? (
                  <Button asChild className="w-full" size="lg">
                    <Link href={LESSON_ROUTE(slug, firstLesson.globalId)}>
                      {t('startLearning')}
                    </Link>
                  </Button>
                ) : (
                  <Button disabled className="w-full" size="lg">
                    {t('enrolled')}
                  </Button>
                )
              ) : (
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleEnroll}
                  disabled={enrolling}
                >
                  {enrolling ? t('enrolling') : t('enrollNow')}
                </Button>
              )}
              <Separator />
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>{t('lessons')}</span>
                  <span>{totalLessons}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('totalDuration')}</span>
                  <span>{formatDuration(totalDuration)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('level')}</span>
                  <span className="capitalize">{t(course.level as any)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
