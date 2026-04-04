import { api } from '@/src/lib/services/api'
import type { IGetCourseContentResponseDto } from '@/src/types/models'
import { getServerAuth } from '@/src/lib/auth/session'
import type { Metadata } from 'next'
import { CourseDetailClient } from './_components/course-detail-client'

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
  reply: string | null
  repliedAt: string | null
  repliedBy: {
    globalId: string
    firstName: string
    lastName: string
    avatar: string | null
  } | null
}

interface ReviewsData {
  reviews: Review[]
  total: number
  page: number
  limit: number
  averageRating: number
  totalReviews: number
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const res = await api.get<{ course: CourseDetail }>(
    `/eace-learning/courses/${slug}`
  )
  const course = res.success ? res.data?.course : null

  if (!course) return { title: 'Course Not Found' }

  return {
    title: course.title,
    description: course.description ?? `${course.title} - EAce Learning`,
    openGraph: {
      title: course.title,
      description: course.description ?? undefined,
      images: course.thumbnail ? [{ url: course.thumbnail }] : undefined,
    },
  }
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const auth = await getServerAuth()

  const [courseRes, contentRes] = await Promise.all([
    api.get<{ course: CourseDetail }>(`/eace-learning/courses/${slug}`),
    api.get<IGetCourseContentResponseDto>(
      `/eace-learning/courses/${slug}/content`,
    ),
  ])

  const course = courseRes.success ? courseRes.data?.course ?? null : null
  const sections = contentRes.success
    ? contentRes.data?.sections ?? []
    : []

  let reviews: ReviewsData | null = null
  if (course) {
    const reviewsRes = await api.get<ReviewsData>(
      `/eace-learning/reviews/courses/${course.globalId}`,
    )
    if (reviewsRes.success && reviewsRes.data) {
      reviews = reviewsRes.data
    }
  }

  return (
    <CourseDetailClient
      course={course}
      sections={sections}
      reviews={reviews}
      token={auth?.token ?? null}
      slug={slug}
      userRole={auth?.role ?? null}
    />
  )
}
