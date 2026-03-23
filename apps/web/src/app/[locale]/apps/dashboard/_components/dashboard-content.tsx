'use client'

import { MY_COURSES_ROUTE } from '@/src/lib/consts/routes'
import { useTabParam } from '@/src/lib/hooks/use-tab-param'
import { Link } from '@/src/lib/i18n'
import type {
  IAdminDashboardResponseDto,
  IInstructorDashboardResponseDto,
} from '@/src/types/models'
import { cn } from '@workspace/ui/lib/utils'
import {
  BookOpen,
  GraduationCap,
  MessageSquareText,
  Plus,
  Star,
  TrendingUp,
  Users,
} from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { CategoriesTable } from './categories-table'
import { CoursesTable } from './courses-table'
import { DonutChart } from './donut-chart'
import { EnrollmentChart } from './enrollment-chart'
import { UsersTable } from './users-table'

/* ─── Shared: Stat Card ──────────────────────────────────── */

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
}: {
  title: string
  value: string | number
  subtitle?: string
  icon: React.ComponentType<{ className?: string }>
  color: string
}) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-4 transition-colors hover:border-border-hover">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-medium tracking-wider text-text-quaternary uppercase">
            {title}
          </p>
          <p className="mt-1.5 text-2xl font-bold text-foreground tabular-nums">
            {value}
          </p>
          {subtitle && (
            <p className="mt-0.5 text-[11px] text-text-tertiary">{subtitle}</p>
          )}
        </div>
        <div
          className={cn(
            'flex size-10 items-center justify-center rounded-xl',
            color
          )}
        >
          <Icon className="size-5" />
        </div>
      </div>
      <div className="absolute -right-4 -bottom-4 opacity-[0.03]">
        <Icon className="size-24" />
      </div>
    </div>
  )
}

/* ─── Shared: Section wrapper ────────────────────────────── */

function Section({
  title,
  action,
  children,
  className,
  noPadding,
}: {
  title: string
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
  noPadding?: boolean
}) {
  return (
    <div className={cn('rounded-xl border border-border bg-card', className)}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <h3 className="text-[13px] font-semibold text-foreground">{title}</h3>
        {action}
      </div>
      <div className={noPadding ? '' : 'p-5'}>{children}</div>
    </div>
  )
}

/* ─── Shared: Rating ring (SVG) ──────────────────────────── */

function RatingRing({ value, max = 5 }: { value: number; max?: number }) {
  const pct = (value / max) * 100
  const radius = 20
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (pct / 100) * circumference
  const color = value >= 4 ? '#4ADE80' : value >= 3 ? '#FBBF24' : '#F87171'

  return (
    <div className="relative flex size-14 shrink-0 items-center justify-center">
      <svg className="size-full -rotate-90" viewBox="0 0 48 48">
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          className="text-secondary"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700"
        />
      </svg>
      <span className="absolute text-sm font-bold text-foreground tabular-nums">
        {value > 0 ? value.toFixed(1) : '-'}
      </span>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════ */
/* ─── Instructor Dashboard ───────────────────────────────── */
/* ═══════════════════════════════════════════════════════════ */

function InstructorDashboardView({
  data,
}: {
  data: IInstructorDashboardResponseDto
}) {
  const t = useTranslations('dashboard')
  const tc = useTranslations('courses')

  const maxEnrollments = Math.max(
    ...data.courses.map((c) => c.totalEnrollments),
    1
  )

  return (
    <div className="space-y-6">
      {/* ── Row 1: Stats ─────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title={t('totalCourses')}
          value={data.totalCourses}
          icon={BookOpen}
          color="bg-emerald-500/10 text-emerald-400"
        />
        <StatCard
          title={t('totalStudents')}
          value={data.totalStudents.toLocaleString()}
          icon={Users}
          color="bg-blue-500/10 text-blue-400"
        />
        <StatCard
          title={t('totalReviews')}
          value={data.totalReviews.toLocaleString()}
          icon={MessageSquareText}
          color="bg-violet-500/10 text-violet-400"
        />
        <StatCard
          title={t('averageRating')}
          value={data.averageRating > 0 ? data.averageRating.toFixed(1) : '-'}
          subtitle={
            data.averageRating > 0
              ? `${tc('free')} ${data.totalReviews} ${t('reviews').toLowerCase()}`
              : undefined
          }
          icon={TrendingUp}
          color="bg-amber-500/10 text-amber-400"
        />
      </div>

      {/* ── Row 2: Enrollment trend chart + Rating ring ── */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Section
          title={t('enrollments')}
          className="lg:col-span-2"
          action={
            <span className="text-[11px] text-text-quaternary">
              {t('last30Days', { defaultValue: 'Last 30 days' })}
            </span>
          }
        >
          <EnrollmentChart data={data.enrollmentTrend ?? []} />
        </Section>

        {/* Rating overview */}
        <Section title={t('averageRating')}>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-center gap-1">
              <RatingRing value={data.averageRating} />
              <span className="text-[10px] text-text-quaternary">
                {data.totalReviews} {t('reviews').toLowerCase()}
              </span>
            </div>
            <div className="flex-1 space-y-1">
              {[5, 4, 3, 2, 1].map((star) => {
                const dist =
                  data.totalReviews > 0
                    ? Math.round(data.averageRating) === star
                      ? 70
                      : Math.abs(Math.round(data.averageRating) - star) === 1
                        ? 20
                        : 5
                    : 0
                return (
                  <div key={star} className="flex items-center gap-1.5">
                    <span className="w-2 text-right text-[10px] text-text-quaternary tabular-nums">
                      {star}
                    </span>
                    <Star className="size-2.5 fill-yellow-400 text-yellow-400" />
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-yellow-400/60 transition-all"
                        style={{ width: `${dist}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Section>
      </div>

      {/* ── Row 3: Course management table ───────────────── */}
      <Section title={t('myCourses')} noPadding>
        <CoursesTable data={data.courses} />
      </Section>

      {/* ── Row 4: Recent reviews ────────────────────────── */}
      <Section title={t('recentReviews')}>
        {data.recentReviews.length > 0 ? (
          <div className="space-y-3">
            {data.recentReviews.map((review) => (
              <div
                key={review.globalId}
                className="flex gap-3 rounded-lg border border-border bg-background p-3.5"
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-xs font-bold text-blue-400">
                  {review.userName.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">
                        {review.userName}
                      </span>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={cn(
                              'size-3',
                              star <= review.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-text-quaternary'
                            )}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-[11px] text-text-quaternary">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-text-tertiary">
                    {review.courseTitle}
                  </p>
                  {review.comment && (
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {review.comment}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="py-6 text-center text-sm text-text-tertiary">
            {t('noData')}
          </p>
        )}
      </Section>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════ */
/* ─── Admin Dashboard ────────────────────────────────────── */
/* ═══════════════════════════════════════════════════════════ */

function AdminDashboardView({ data }: { data: IAdminDashboardResponseDto }) {
  const t = useTranslations('dashboard')
  const tr = useTranslations('auth.roles')
  const tc = useTranslations('courses')
  const { data: session } = useSession()
  const token = session?.user?.accessToken

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title={t('totalUsers')}
          value={data.totalUsers.toLocaleString()}
          icon={Users}
          color="bg-blue-500/10 text-blue-400"
        />
        <StatCard
          title={t('totalCourses')}
          value={data.totalCourses.toLocaleString()}
          icon={BookOpen}
          color="bg-emerald-500/10 text-emerald-400"
        />
        <StatCard
          title={t('totalEnrollments')}
          value={data.totalEnrollments.toLocaleString()}
          icon={GraduationCap}
          color="bg-violet-500/10 text-violet-400"
        />
        <StatCard
          title={t('totalReviews')}
          value={data.totalReviews.toLocaleString()}
          icon={Star}
          color="bg-amber-500/10 text-amber-400"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Section title={t('usersByRole')}>
          <DonutChart
            segments={data.usersByRole.map((item) => ({
              label: tr(item.role as 'STUDENT' | 'INSTRUCTOR' | 'ADMIN'),
              value: item.count,
              color:
                item.role === 'ADMIN'
                  ? '#F87171'
                  : item.role === 'INSTRUCTOR'
                    ? '#60A5FA'
                    : '#4ADE80',
            }))}
            total={data.totalUsers}
            centerLabel={t('totalUsers').toLowerCase()}
          />
        </Section>

        <Section title={t('coursesByStatus')}>
          <DonutChart
            segments={data.coursesByStatus.map((item) => ({
              label: tc(
                `status.${item.status.toLowerCase() as 'draft' | 'published' | 'archived'}`
              ),
              value: item.count,
              color:
                item.status === 'PUBLISHED'
                  ? '#4ADE80'
                  : item.status === 'DRAFT'
                    ? '#FBBF24'
                    : '#A1A1AA',
            }))}
            total={data.totalCourses}
            centerLabel={t('totalCourses').toLowerCase()}
          />
        </Section>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Section title={t('topRatedCourses')}>
          {data.topRatedCourses.length > 0 ? (
            <div className="space-y-2">
              {data.topRatedCourses.map((course, i) => (
                <div
                  key={course.globalId}
                  className="flex items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-accent"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-secondary text-[11px] font-bold text-text-tertiary">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm text-foreground">
                    {course.title}
                  </span>
                  <div className="flex shrink-0 items-center gap-1">
                    <Star className="size-3.5 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-foreground tabular-nums">
                      {course.averageRating}
                    </span>
                    <span className="text-[11px] text-text-tertiary">
                      ({course.totalReviews})
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-4 text-center text-sm text-text-tertiary">
              {t('noData')}
            </p>
          )}
        </Section>

        <Section title={t('recentEnrollments')}>
          {data.recentEnrollments.length > 0 ? (
            <div className="space-y-2">
              {data.recentEnrollments.map((enrollment) => (
                <div
                  key={enrollment.globalId}
                  className="flex items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-accent"
                >
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-violet-500/10 text-[11px] font-bold text-violet-400">
                    {enrollment.userName.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">
                      {enrollment.userName}
                    </p>
                    <p className="truncate text-[11px] text-text-tertiary">
                      {enrollment.courseTitle}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] text-text-quaternary">
                    {new Date(enrollment.enrolledAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-4 text-center text-sm text-text-tertiary">
              {t('noData')}
            </p>
          )}
        </Section>
      </div>

      {/* User management table */}
      {token && (
        <Section title={t('userManagement')} noPadding>
          <UsersTable token={token} />
        </Section>
      )}

      {/* Category management table */}
      {token && (
        <Section title={t('categoryManagement')} noPadding>
          <CategoriesTable token={token} />
        </Section>
      )}
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════ */
/* ─── Dashboard Content (exported) ───────────────────────── */
/* ═══════════════════════════════════════════════════════════ */

export function DashboardContent({
  role,
  adminData,
  instructorData,
}: {
  role: string
  adminData: IAdminDashboardResponseDto | null
  instructorData: IInstructorDashboardResponseDto | null
}) {
  const t = useTranslations('dashboard')
  const isAdmin = role === 'admin'

  return (
    <div className="px-12 py-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">{t('title')}</h1>
          <p className="mt-0.5 text-xs text-text-tertiary">
            {isAdmin ? t('admin') : t('instructorDash')}
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href={MY_COURSES_ROUTE}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Plus className="size-3.5" />
            {t('createCourse')}
          </Link>
        </div>
      </div>

      {/* Content */}
      {isAdmin && adminData ? (
        <AdminInstructorTabs
          adminData={adminData}
          instructorData={instructorData}
        />
      ) : instructorData ? (
        <InstructorDashboardView data={instructorData} />
      ) : null}
    </div>
  )
}

/* ─── Admin tab switcher ─────────────────────────────────── */

function AdminInstructorTabs({
  adminData,
  instructorData,
}: {
  adminData: IAdminDashboardResponseDto
  instructorData: IInstructorDashboardResponseDto | null
}) {
  const t = useTranslations('dashboard')
  const [activeTab, setActiveTab] = useTabParam<string>('admin')

  const tabs = [
    { key: 'admin', label: t('admin') },
    ...(instructorData
      ? [{ key: 'instructor', label: t('instructorDash') }]
      : []),
  ]

  return (
    <>
      {tabs.length > 1 && (
        <div className="mb-6 flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'flex h-8 items-center rounded-lg px-3 text-[13px] font-medium transition-colors',
                activeTab === tab.key
                  ? 'bg-accent text-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}
      {activeTab === 'admin' && <AdminDashboardView data={adminData} />}
      {activeTab === 'instructor' && instructorData && (
        <InstructorDashboardView data={instructorData} />
      )}
    </>
  )
}
