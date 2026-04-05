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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@workspace/ui/components/dialog'
import { Separator } from '@workspace/ui/components/separator'
import { Textarea } from '@workspace/ui/components/textarea'
import { cn } from '@workspace/ui/lib/utils'
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@workspace/ui/components/avatar'
import {
  BookOpen,
  Clock,
  FileText,
  HelpCircle,
  Loader2,
  MessageSquare,
  Play,
  Star,
  User,
} from 'lucide-react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'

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

interface ReviewUser {
  globalId: string
  firstName: string
  lastName: string
  avatar: string | null
}

interface Review {
  globalId: string
  rating: number
  comment: string | null
  createdAt: string
  user: ReviewUser
  reply: string | null
  repliedAt: string | null
  repliedBy: ReviewUser | null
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

interface CourseDetailClientProps {
  course: CourseDetail | null
  sections: Section[]
  reviews: ReviewsData | null
  token: string | null
  slug: string
  userRole: string | null
}

export function CourseDetailClient({
  course,
  sections,
  reviews: initialReviews,
  token,
  slug,
  userRole,
}: CourseDetailClientProps) {
  const t = useTranslations('courses')

  const [reviews, setReviews] = useState(initialReviews)
  const [enrolling, setEnrolling] = useState(false)
  const [enrolled, setEnrolled] = useState(false)
  const [message, setMessage] = useState('')
  const [showCheckout, setShowCheckout] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('CREDIT_CARD')
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [submittingReview, setSubmittingReview] = useState(false)
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [replyText, setReplyText] = useState('')
  const [submittingReply, setSubmittingReply] = useState(false)

  const canReply =
    userRole === 'ADMIN' || userRole === 'INSTRUCTOR'

  // Check enrollment status on load
  useEffect(() => {
    if (!token || !course) return
    api
      .get<{ courses: { slug: string }[] }>(
        '/eace-learning/enrollments/my-courses',
        { token },
      )
      .then((res) => {
        if (res.success && res.data) {
          const isEnrolled = res.data.courses.some((c) => c.slug === slug)
          if (isEnrolled) setEnrolled(true)
        }
      })
  }, [token, course, slug])

  const fetchReviews = async (courseGlobalId: string) => {
    const res = await api.get<ReviewsData>(
      `/eace-learning/reviews/courses/${courseGlobalId}`,
    )
    if (res.success && res.data) setReviews(res.data)
  }

  const handleEnroll = async () => {
    if (!token || !course) return

    // If course has a price, show checkout dialog instead of direct enroll
    if (course.price > 0) {
      setShowCheckout(true)
      return
    }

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

  const handlePayment = async () => {
    if (!token || !course) return
    setEnrolling(true)
    try {
      const res = await api.post(
        '/eace-learning/payments',
        { courseGlobalId: course.globalId, method: paymentMethod },
        { token }
      )
      if (res.success) {
        setEnrolled(true)
        setShowCheckout(false)
        setMessage(t('paymentSuccess', { defaultValue: 'Payment successful! You are now enrolled.' }))
      } else {
        if (res.message?.some((m) => m.includes('already'))) {
          setEnrolled(true)
          setShowCheckout(false)
          setMessage(t('alreadyEnrolled'))
        } else {
          toast.error(res.message?.[0] || 'Payment failed')
        }
      }
    } catch {
      toast.error('Payment failed')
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

  const handleSubmitReply = async (reviewGlobalId: string) => {
    if (!token || !replyText.trim()) return
    setSubmittingReply(true)
    try {
      const res = await api.patch<{ message: string }>(
        `/eace-learning/reviews/${reviewGlobalId}/reply`,
        { reply: replyText.trim() },
        { token },
      )
      if (res.success) {
        toast.success(t('replySuccess'))
        setReplyingTo(null)
        setReplyText('')
        if (course) fetchReviews(course.globalId)
      } else {
        toast.error(res.message?.[0] ?? 'Error')
      }
    } finally {
      setSubmittingReply(false)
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
    0,
  )
  const firstLesson = sections[0]?.lessons[0]

  const formatPrice = (price: number) =>
    price > 0 ? `${Math.round(price).toLocaleString('vi-VN')}đ` : t('free')

  if (!course) {
    return (
      <div className="flex grow items-center justify-center bg-background">
        <p className="text-sm text-text-tertiary">{t('noResults')}</p>
      </div>
    )
  }

  return (
    <div className="flex grow flex-col overflow-y-auto bg-background">
      <div className="grow px-8 py-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main */}
          <div className="lg:col-span-2">
            <span className="text-xs font-medium text-text-tertiary">
              {course.category.name}
            </span>
            <h1 className="mt-1 text-2xl font-bold text-foreground">
              {course.title}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
              <User className="size-3.5" />
              {t('instructor')}: {course.instructor.firstName}{' '}
              {course.instructor.lastName}
            </p>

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
                    'bg-secondary text-muted-foreground',
                )}
              >
                {t(
                  course.level.toLowerCase() as
                    | 'beginner'
                    | 'intermediate'
                    | 'advanced',
                )}
              </span>
              {reviews && reviews.totalReviews > 0 && (
                <span className="flex items-center gap-1">
                  <Star className="size-3.5 fill-yellow-400 text-yellow-400" />
                  {reviews.averageRating} ({reviews.totalReviews})
                </span>
              )}
            </div>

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

            <Separator className="my-8" />
            <h2 className="mb-4 text-lg font-semibold text-foreground">
              {t('review')}
            </h2>

            {token && enrolled && (
              <div className="mb-6 rounded-xl border border-border bg-card p-4">
                <Textarea
                  placeholder={t('reviewPlaceholder')}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="resize-none"
                  rows={3}
                />
                <div className="mt-3 flex items-center justify-end gap-3">
                  <div className="flex items-center gap-0.5">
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
                              : 'text-text-quaternary',
                          )}
                        />
                      </button>
                    ))}
                  </div>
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
              </div>
            )}

            {reviews && reviews.reviews.length > 0 ? (
              <div className="space-y-0 divide-y divide-border">
                {reviews.reviews.map((review) => {
                  const initials =
                    (review.user.firstName?.[0] ?? '') +
                    (review.user.lastName?.[0] ?? '')

                  return (
                    <div key={review.globalId} className="py-5 first:pt-0">
                      {/* Review */}
                      <div className="flex gap-3">
                        <Avatar className="size-9 shrink-0">
                          {review.user.avatar && (
                            <AvatarImage src={review.user.avatar} />
                          )}
                          <AvatarFallback className="bg-primary/10 text-xs font-medium text-primary">
                            {initials || <User className="size-4" />}
                          </AvatarFallback>
                        </Avatar>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-foreground">
                              {review.user.firstName} {review.user.lastName}
                            </span>
                            <div className="flex">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  className={cn(
                                    'size-3',
                                    star <= review.rating
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'text-text-quaternary',
                                  )}
                                />
                              ))}
                            </div>
                            <span className="text-[11px] text-text-tertiary">
                              {new Date(review.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          {review.comment && (
                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                              {review.comment}
                            </p>
                          )}

                          {/* Reply button */}
                          {canReply && !review.reply && replyingTo !== review.globalId && (
                            <button
                              type="button"
                              onClick={() => {
                                setReplyingTo(review.globalId)
                                setReplyText('')
                              }}
                              className="mt-2 flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
                            >
                              <MessageSquare className="size-3" />
                              {t('reply')}
                            </button>
                          )}

                          {/* Reply form */}
                          {replyingTo === review.globalId && (
                            <div className="mt-3">
                              <Textarea
                                placeholder={t('replyPlaceholder')}
                                value={replyText}
                                onChange={(e) => setReplyText(e.target.value)}
                                className="resize-none text-sm"
                                rows={2}
                                autoFocus
                              />
                              <div className="mt-2 flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => setReplyingTo(null)}
                                  className="h-7 rounded-md px-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent"
                                >
                                  {t('cancel')}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleSubmitReply(review.globalId)}
                                  disabled={submittingReply || !replyText.trim()}
                                  className="h-7 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
                                >
                                  {submittingReply ? (
                                    <Loader2 className="size-3 animate-spin" />
                                  ) : (
                                    t('submitReply')
                                  )}
                                </button>
                              </div>
                            </div>
                          )}

                          {/* Existing reply */}
                          {review.reply && review.repliedBy && (
                            <div className="mt-4 flex gap-3">
                              <Avatar className="size-8 shrink-0 ring-1 ring-primary/20 ring-offset-1 ring-offset-background">
                                {review.repliedBy.avatar && (
                                  <AvatarImage src={review.repliedBy.avatar} />
                                )}
                                <AvatarFallback className="bg-primary/10 text-[11px] font-semibold text-primary">
                                  {(review.repliedBy.firstName?.[0] ?? '') +
                                    (review.repliedBy.lastName?.[0] ?? '')}
                                </AvatarFallback>
                              </Avatar>
                              <div className="min-w-0 flex-1 rounded-lg rounded-tl-none bg-accent/60 px-3.5 py-2.5">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium text-foreground">
                                    {review.repliedBy.firstName}{' '}
                                    {review.repliedBy.lastName}
                                  </span>
                                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                                    {t('instructorReply')}
                                  </span>
                                  {review.repliedAt && (
                                    <span className="text-[11px] text-text-tertiary">
                                      {new Date(review.repliedAt).toLocaleDateString()}
                                    </span>
                                  )}
                                </div>
                                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                  {review.reply}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <p className="text-sm text-text-tertiary">{t('noReviews')}</p>
            )}
          </div>

          {/* Sidebar card */}
          <div>
            <div className="sticky top-16 rounded-xl border border-border bg-card p-5">
              {course.thumbnail && (
                <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-lg">
                  <Image
                    src={course.thumbnail}
                    alt={course.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                  />
                </div>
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
                      levelColors[course.level] || 'text-foreground',
                    )}
                  >
                    {t(
                      course.level.toLowerCase() as
                        | 'beginner'
                        | 'intermediate'
                        | 'advanced',
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Checkout Dialog */}
      <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t('checkout', { defaultValue: 'Checkout' })}</DialogTitle>
            <DialogDescription>
              {t('checkoutDesc', { defaultValue: 'Complete payment to enroll in this course.' })}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex items-center justify-between rounded-lg border p-3">
              <span className="text-sm font-medium">{course?.title}</span>
              <span className="text-lg font-bold text-primary">
                {formatPrice(course?.price ?? 0)}
              </span>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">
                {t('paymentMethod', { defaultValue: 'Payment Method' })}
              </label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { value: 'CREDIT_CARD', label: t('creditCard', { defaultValue: 'Credit Card' }), icon: '💳' },
                  { value: 'BANK_TRANSFER', label: t('bankTransfer', { defaultValue: 'Bank Transfer' }), icon: '🏦' },
                  { value: 'E_WALLET', label: t('eWallet', { defaultValue: 'E-Wallet (MoMo, ZaloPay)' }), icon: '📱' },
                ].map((m) => (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() => setPaymentMethod(m.value)}
                    className={cn(
                      'flex items-center gap-3 rounded-lg border p-3 text-sm transition-colors',
                      paymentMethod === m.value
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'hover:bg-muted'
                    )}
                  >
                    <span className="text-lg">{m.icon}</span>
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              {t('mockPaymentNote', { defaultValue: '* This is a simulated payment for demonstration purposes.' })}
            </p>
          </div>
          <DialogFooter>
            <button
              type="button"
              onClick={() => setShowCheckout(false)}
              className="h-9 rounded-lg border px-4 text-sm font-medium transition-colors hover:bg-muted"
            >
              {t('cancel', { defaultValue: 'Cancel' })}
            </button>
            <button
              type="button"
              onClick={handlePayment}
              disabled={enrolling}
              className="h-9 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
            >
              {enrolling
                ? t('processing', { defaultValue: 'Processing...' })
                : t('payNow', { defaultValue: 'Pay Now' })}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
