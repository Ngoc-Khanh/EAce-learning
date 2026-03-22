'use client'

import { Button } from '@workspace/ui/components/button'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@workspace/ui/components/card'
import { Progress } from '@workspace/ui/components/progress'
import { BookOpen } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
  COURSES_ROUTE,
  COURSE_DETAIL_ROUTE,
  LOGIN_ROUTE,
} from 'src/lib/consts/routes'
import { Link } from 'src/lib/i18n'
import { api } from 'src/lib/services/api'

interface MyCourse {
  globalId: string
  title: string
  slug: string
  thumbnail: string | null
  progress: number
  totalLessons: number
  completedLessons: number
  enrolledAt: string
}

export default function MyCoursesPage() {
  const t = useTranslations('courses')
  const { data: session, status } = useSession()
  const router = useRouter()
  const token = (session?.user as any)?.accessToken

  const [courses, setCourses] = useState<MyCourse[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push(LOGIN_ROUTE)
      return
    }
    if (!token) return

    const fetchMyCourses = async () => {
      setIsLoading(true)
      try {
        const res = await api.get<{ courses: MyCourse[] }>(
          '/eace-learning/enrollments/my-courses',
          { token }
        )
        if (res.success && res.data) {
          setCourses(res.data.courses)
        }
      } finally {
        setIsLoading(false)
      }
    }
    fetchMyCourses()
  }, [token, status])

  if (isLoading)
    return <p className="p-8 text-muted-foreground">{t('loading')}</p>

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">{t('myCourses')}</h1>
        <p className="text-muted-foreground">{t('myCoursesDesc')}</p>
      </div>

      {courses.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-16">
          <BookOpen className="size-16 text-muted-foreground" />
          <p className="text-muted-foreground">{t('noCourses')}</p>
          <Button asChild>
            <Link href={COURSES_ROUTE}>{t('browseCourses')}</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <Link
              key={course.globalId}
              href={COURSE_DETAIL_ROUTE(course.slug)}
            >
              <Card className="h-full transition-shadow hover:shadow-lg">
                <div className="aspect-video w-full overflow-hidden rounded-t-lg bg-muted">
                  {course.thumbnail ? (
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="size-full object-cover"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center text-muted-foreground">
                      <BookOpen className="size-10" />
                    </div>
                  )}
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="line-clamp-2 text-lg">
                    {course.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{t('progress')}</span>
                    <span>{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} className="h-2" />
                  <p className="text-xs text-muted-foreground">
                    {course.completedLessons} / {course.totalLessons}{' '}
                    {t('lessons')} {t('completed').toLowerCase()}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" size="sm" className="w-full">
                    {course.progress > 0
                      ? t('continueLearning')
                      : t('startLearning')}
                  </Button>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
