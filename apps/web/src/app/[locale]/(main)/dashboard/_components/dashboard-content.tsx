'use client'

import { Badge } from '@workspace/ui/components/badge'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@workspace/ui/components/card'
import { Separator } from '@workspace/ui/components/separator'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@workspace/ui/components/tabs'
import { BookOpen, GraduationCap, Settings, Star, Users } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { DASHBOARD_MANAGE_COURSE_ROUTE } from 'src/lib/consts/routes'
import { Link } from 'src/lib/i18n'

interface AdminDashboard {
  totalUsers: number
  totalCourses: number
  totalEnrollments: number
  totalReviews: number
  usersByRole: { role: string; count: number }[]
  coursesByStatus: { status: string; count: number }[]
  recentEnrollments: {
    globalId: string
    userName: string
    courseTitle: string
    enrolledAt: string
  }[]
  topRatedCourses: {
    globalId: string
    title: string
    slug: string
    averageRating: number
    totalReviews: number
  }[]
}

interface InstructorDashboard {
  totalCourses: number
  totalStudents: number
  totalReviews: number
  averageRating: number
  courses: {
    globalId: string
    title: string
    slug: string
    status: string
    totalEnrollments: number
    averageRating: number
    totalReviews: number
  }[]
  recentReviews: {
    globalId: string
    rating: number
    comment: string | null
    courseTitle: string
    userName: string
    createdAt: string
  }[]
}

function StatCard({
  title,
  value,
  icon: Icon,
}: {
  title: string
  value: string | number
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 pt-6">
        <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10">
          <Icon className="size-6 text-primary" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  )
}

function AdminDashboardView({ data }: { data: AdminDashboard }) {
  const t = useTranslations('dashboard')

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title={t('totalUsers')}
          value={data.totalUsers}
          icon={Users}
        />
        <StatCard
          title={t('totalCourses')}
          value={data.totalCourses}
          icon={BookOpen}
        />
        <StatCard
          title={t('totalEnrollments')}
          value={data.totalEnrollments}
          icon={GraduationCap}
        />
        <StatCard
          title={t('totalReviews')}
          value={data.totalReviews}
          icon={Star}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t('usersByRole')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.usersByRole.map((item) => (
                <div
                  key={item.role}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm capitalize">{item.role}</span>
                  <Badge variant="secondary">{item.count}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t('coursesByStatus')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.coursesByStatus.map((item) => (
                <div
                  key={item.status}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm capitalize">{item.status}</span>
                  <Badge variant="secondary">{item.count}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t('topRatedCourses')}</CardTitle>
          </CardHeader>
          <CardContent>
            {data.topRatedCourses.length > 0 ? (
              <div className="space-y-3">
                {data.topRatedCourses.map((course) => (
                  <div
                    key={course.globalId}
                    className="flex items-center justify-between"
                  >
                    <span className="line-clamp-1 text-sm">{course.title}</span>
                    <div className="flex shrink-0 items-center gap-1">
                      <Star className="size-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">
                        {course.averageRating}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        ({course.totalReviews})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">{t('noData')}</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              {t('recentEnrollments')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {data.recentEnrollments.length > 0 ? (
              <div className="space-y-3">
                {data.recentEnrollments.map((enrollment) => (
                  <div
                    key={enrollment.globalId}
                    className="flex items-center justify-between text-sm"
                  >
                    <div>
                      <p className="font-medium">{enrollment.userName}</p>
                      <p className="text-xs text-muted-foreground">
                        {enrollment.courseTitle}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {new Date(enrollment.enrolledAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">{t('noData')}</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function InstructorDashboardView({ data }: { data: InstructorDashboard }) {
  const t = useTranslations('dashboard')

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title={t('totalCourses')}
          value={data.totalCourses}
          icon={BookOpen}
        />
        <StatCard
          title={t('totalStudents')}
          value={data.totalStudents}
          icon={Users}
        />
        <StatCard
          title={t('totalReviews')}
          value={data.totalReviews}
          icon={Star}
        />
        <StatCard
          title={t('averageRating')}
          value={data.averageRating > 0 ? data.averageRating.toString() : '-'}
          icon={Star}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">{t('myCourses')}</CardTitle>
          </CardHeader>
          <CardContent>
            {data.courses.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-muted-foreground">
                      <th className="pb-2 font-medium">{t('course')}</th>
                      <th className="pb-2 font-medium">{t('status')}</th>
                      <th className="pb-2 font-medium">{t('enrollments')}</th>
                      <th className="pb-2 font-medium">{t('reviews')}</th>
                      <th className="pb-2 font-medium">
                        {t('averageRating')}
                      </th>
                      <th className="pb-2 font-medium"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.courses.map((course) => (
                      <tr
                        key={course.globalId}
                        className="border-b last:border-0"
                      >
                        <td className="py-3 font-medium">{course.title}</td>
                        <td className="py-3">
                          <Badge variant="secondary" className="capitalize">
                            {course.status}
                          </Badge>
                        </td>
                        <td className="py-3">{course.totalEnrollments}</td>
                        <td className="py-3">{course.totalReviews}</td>
                        <td className="py-3">
                          {course.averageRating > 0 ? (
                            <div className="flex items-center gap-1">
                              <Star className="size-4 fill-yellow-400 text-yellow-400" />
                              {course.averageRating}
                            </div>
                          ) : (
                            '-'
                          )}
                        </td>
                        <td className="py-3">
                          <Link
                            href={DASHBOARD_MANAGE_COURSE_ROUTE(course.slug)}
                            className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                          >
                            <Settings className="size-3" />
                            {t('manage')}
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">{t('noData')}</p>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">{t('recentReviews')}</CardTitle>
          </CardHeader>
          <CardContent>
            {data.recentReviews.length > 0 ? (
              <div className="space-y-4">
                {data.recentReviews.map((review) => (
                  <div key={review.globalId}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{review.userName}</span>
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`size-3 ${star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {review.courseTitle}
                    </p>
                    {review.comment && (
                      <p className="mt-1 text-sm">{review.comment}</p>
                    )}
                    <Separator className="mt-3" />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">{t('noData')}</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export function DashboardContent({
  role,
  adminData,
  instructorData,
}: {
  role: string
  adminData: AdminDashboard | null
  instructorData: InstructorDashboard | null
}) {
  const t = useTranslations('dashboard')

  if (role === 'admin') {
    return (
      <Tabs defaultValue="admin">
        <TabsList className="mb-6">
          <TabsTrigger value="admin">{t('admin')}</TabsTrigger>
          <TabsTrigger value="instructor">{t('instructorDash')}</TabsTrigger>
        </TabsList>
        <TabsContent value="admin">
          {adminData && <AdminDashboardView data={adminData} />}
        </TabsContent>
        <TabsContent value="instructor">
          {instructorData && (
            <InstructorDashboardView data={instructorData} />
          )}
        </TabsContent>
      </Tabs>
    )
  }

  return instructorData ? (
    <InstructorDashboardView data={instructorData} />
  ) : null
}
