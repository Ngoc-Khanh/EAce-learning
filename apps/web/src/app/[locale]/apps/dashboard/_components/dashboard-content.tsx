'use client'

import { COURSES_ROUTE, MY_COURSES_ROUTE } from '@/src/lib/consts/routes'
import { useTabParam } from '@/src/lib/hooks/use-tab-param'
import { Link } from '@/src/lib/i18n'
import type {
  IAdminDashboardResponseDto,
  IInstructorDashboardResponseDto,
  IStudentDashboardResponseDto,
} from '@/src/types/models'
import { cn } from '@workspace/ui/lib/utils'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  GraduationCap,
  MessageSquareText,
  Play,
  Plus,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Trophy,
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

/* ─── Shared: Progress ring (SVG) ────────────────────────── */

function ProgressRing({ value, size = 36 }: { value: number; size?: number }) {
  const radius = (size - 6) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (value / 100) * circumference
  const color = value >= 80 ? '#4ADE80' : value >= 40 ? '#60A5FA' : '#FBBF24'

  return (
    <div
      className="relative flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg className="size-full -rotate-90" viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          className="text-secondary"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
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
      <span className="absolute text-[10px] font-bold text-foreground tabular-nums">
        {value}%
      </span>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════ */
/* ─── Student Dashboard ────────────────────────────────────  */
/* ═══════════════════════════════════════════════════════════ */

/* ─── Big arc progress (hero) ────────────────────────────── */

function HeroProgress({ value }: { value: number }) {
  const r = 58
  const stroke = 8
  const viewBox = (r + stroke) * 2
  const center = r + stroke
  // semicircle (180°)
  const circumference = Math.PI * r
  const offset = circumference - (Math.min(value, 100) / 100) * circumference
  const color =
    value >= 80
      ? 'url(#grad-green)'
      : value >= 40
        ? 'url(#grad-blue)'
        : 'url(#grad-amber)'

  return (
    <div className="relative flex flex-col items-center">
      <svg
        width={viewBox}
        height={center + 4}
        viewBox={`0 0 ${viewBox} ${center + 4}`}
      >
        <defs>
          <linearGradient id="grad-green" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#4ade80" />
          </linearGradient>
          <linearGradient id="grad-blue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#60a5fa" />
          </linearGradient>
          <linearGradient id="grad-amber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>
        {/* track */}
        <path
          d={`M ${stroke} ${center} A ${r} ${r} 0 0 1 ${viewBox - stroke} ${center}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          className="text-secondary"
        />
        {/* progress */}
        <path
          d={`M ${stroke} ${center} A ${r} ${r} 0 0 1 ${viewBox - stroke} ${center}`}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000"
        />
      </svg>
      <span className="absolute top-[38%] text-3xl font-extrabold text-foreground tabular-nums">
        {value}%
      </span>
    </div>
  )
}

/* ─── Mini stat pill (for hero row) ──────────────────────── */

function MiniStat({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: number
  color: string
}) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card/60 px-4 py-2.5 backdrop-blur">
      <div
        className={cn(
          'flex size-8 items-center justify-center rounded-lg',
          color
        )}
      >
        <Icon className="size-4" />
      </div>
      <div>
        <p className="text-lg leading-tight font-bold text-foreground tabular-nums">
          {value}
        </p>
        <p className="text-[10px] font-medium tracking-wide text-text-quaternary uppercase">
          {label}
        </p>
      </div>
    </div>
  )
}

/* ─── Course card (grid style) ───────────────────────────── */

function CourseCard({
  course,
  lessonLabel,
  actionLabel,
}: {
  course: IStudentDashboardResponseDto['courses'][number]
  lessonLabel: string
  actionLabel: string
}) {
  const isComplete = course.progress >= 100
  const barColor = isComplete
    ? 'bg-emerald-400'
    : course.progress >= 40
      ? 'bg-blue-400'
      : 'bg-amber-400'

  return (
    <Link
      href={`/apps/my-courses/${course.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-border-hover hover:shadow-lg hover:shadow-black/5"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/9] overflow-hidden bg-secondary">
        {course.thumbnail && course.thumbnail.length > 0 ? (
          <img
            src={course.thumbnail}
            alt=""
            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-2 bg-linear-to-br from-secondary to-secondary/60">
            <BookOpen className="size-10 text-text-quaternary/60" />
          </div>
        )}
        {/* Progress overlay badge */}
        <div className="absolute top-2 right-2 flex items-center gap-1 rounded-lg bg-black/60 px-2 py-1 backdrop-blur-sm">
          {isComplete ? (
            <Trophy className="size-3 text-emerald-400" />
          ) : (
            <Target className="size-3 text-blue-400" />
          )}
          <span className="text-[11px] font-bold text-white tabular-nums">
            {course.progress}%
          </span>
        </div>
        {/* Hover play overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/20">
          <div className="flex size-10 items-center justify-center rounded-full bg-white/90 opacity-0 shadow-lg transition-all group-hover:opacity-100">
            <Play className="size-4 fill-foreground text-foreground" />
          </div>
        </div>
      </div>

      {/* Bottom content */}
      <div className="flex flex-1 flex-col gap-3 p-3.5">
        <p className="line-clamp-2 text-sm leading-snug font-semibold text-foreground">
          {course.title}
        </p>

        <div className="mt-auto space-y-2">
          {/* Lesson count */}
          <div className="flex items-center justify-between text-[11px] text-text-tertiary">
            <span>{lessonLabel}</span>
            <span className="font-medium text-foreground tabular-nums">
              {course.progress}%
            </span>
          </div>
          {/* Progress bar */}
          <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
            <div
              className={cn(
                'h-full rounded-full transition-all duration-500',
                barColor
              )}
              style={{ width: `${Math.min(course.progress, 100)}%` }}
            />
          </div>
        </div>

        {/* CTA */}
        <div
          className={cn(
            'flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-colors',
            isComplete
              ? 'bg-emerald-500/10 text-emerald-500'
              : 'bg-primary/10 text-primary group-hover:bg-primary/20'
          )}
        >
          {isComplete ? (
            <>
              <CheckCircle2 className="size-3.5" />
              {actionLabel}
            </>
          ) : (
            <>
              {actionLabel}
              <ArrowRight className="size-3.5" />
            </>
          )}
        </div>
      </div>
    </Link>
  )
}

function StudentDashboardView({
  data,
}: {
  data: IStudentDashboardResponseDto
}) {
  const t = useTranslations('dashboard')
  const tc = useTranslations('courses')

  return (
    <div className="space-y-8">
      {/* ═══ Hero: welcome + arc progress + mini stats ═══ */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-linear-to-br from-blue-500/[0.06] via-violet-500/[0.04] to-emerald-500/[0.06]">
        {/* Decorative dots */}
        <div className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-blue-500/5 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 size-48 rounded-full bg-emerald-500/5 blur-3xl" />

        <div className="relative flex flex-col items-center gap-6 px-6 pt-8 pb-6 sm:flex-row sm:items-start sm:gap-10 sm:px-10">
          {/* Left: Welcome text */}
          <div className="flex flex-1 flex-col items-center text-center sm:items-start sm:pt-4 sm:text-left">
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="size-5 text-amber-400" />
              <h2 className="text-lg font-bold text-foreground">
                {t('welcomeBack')}
              </h2>
            </div>
            <p className="mb-6 text-sm text-text-tertiary">
              {t('welcomeDesc')}
            </p>
            {/* Mini stats */}
            <div className="flex flex-wrap gap-3">
              <MiniStat
                icon={BookOpen}
                label={t('totalEnrolled')}
                value={data.totalEnrolled}
                color="bg-blue-500/10 text-blue-400"
              />
              <MiniStat
                icon={Trophy}
                label={t('totalCompleted')}
                value={data.totalCompleted}
                color="bg-emerald-500/10 text-emerald-400"
              />
              <MiniStat
                icon={Flame}
                label={t('totalInProgress')}
                value={data.totalInProgress}
                color="bg-amber-500/10 text-amber-400"
              />
            </div>
          </div>

          {/* Right: Arc progress */}
          <div className="flex flex-col items-center gap-1">
            <HeroProgress value={data.averageProgress} />
            <p className="text-[11px] font-medium tracking-wide text-text-quaternary uppercase">
              {t('overallProgress')}
            </p>
          </div>
        </div>
      </div>

      {/* ═══ Course grid ═══ */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-[15px] font-bold text-foreground">
            {t('myProgress')}
          </h3>
          <Link
            href={COURSES_ROUTE}
            className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            {tc('browseCourses')}
            <ArrowRight className="size-3" />
          </Link>
        </div>

        {data.courses.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {data.courses.map((course) => (
              <CourseCard
                key={course.globalId}
                course={course}
                lessonLabel={t('lessonsDone', {
                  done: course.completedLessons,
                  total: course.totalLessons,
                })}
                actionLabel={
                  course.progress >= 100
                    ? tc('completed')
                    : course.progress > 0
                      ? t('viewCourse')
                      : tc('startLearning')
                }
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border py-14">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary">
              <GraduationCap className="size-7 text-text-quaternary" />
            </div>
            <p className="text-sm font-medium text-text-tertiary">
              {tc('noCourses')}
            </p>
            <Link
              href={COURSES_ROUTE}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {tc('browseCourses')}
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        )}
      </div>

      {/* ═══ Bottom row: Activity timeline + Quiz results ═══ */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Recent activity — timeline style */}
        <div className="lg:col-span-3">
          <div className="mb-4 flex items-center gap-2">
            <Clock className="size-4 text-text-quaternary" />
            <h3 className="text-[15px] font-bold text-foreground">
              {t('recentActivity')}
            </h3>
          </div>

          {data.recentActivity.length > 0 ? (
            <div className="relative space-y-0 pl-5">
              {/* Vertical timeline line */}
              <div className="absolute top-2 bottom-2 left-1.5 w-px bg-border" />

              {data.recentActivity.map((activity, i) => (
                <div key={i} className="relative flex gap-4 pb-4 last:pb-0">
                  {/* Dot */}
                  <div className="absolute top-1.5 -left-5 flex size-3.5 items-center justify-center rounded-full border-2 border-emerald-400 bg-card">
                    <div className="size-1.5 rounded-full bg-emerald-400" />
                  </div>
                  {/* Content */}
                  <div className="min-w-0 flex-1 rounded-lg border border-border bg-card p-3 transition-colors hover:border-border-hover">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-foreground">
                          {activity.lessonTitle}
                        </p>
                        <div className="mt-1 flex items-center gap-1.5">
                          <BookOpen className="size-3 shrink-0 text-text-quaternary" />
                          <p className="truncate text-[11px] text-text-tertiary">
                            {activity.courseTitle}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-md bg-secondary px-2 py-0.5 text-[10px] font-medium text-text-tertiary">
                        {new Date(activity.completedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border py-10">
              <Clock className="size-6 text-text-quaternary" />
              <p className="max-w-xs text-center text-sm text-text-tertiary">
                {t('noActivity')}
              </p>
            </div>
          )}
        </div>

        {/* Quiz results — card style with score bars */}
        <div className="lg:col-span-2">
          <div className="mb-4 flex items-center gap-2">
            <GraduationCap className="size-4 text-text-quaternary" />
            <h3 className="text-[15px] font-bold text-foreground">
              {t('quizAttempts')}
            </h3>
          </div>

          {data.quizAttempts.length > 0 ? (
            <div className="space-y-2.5">
              {data.quizAttempts.map((attempt, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-border-hover"
                >
                  <div className="flex items-center gap-3 p-3">
                    {/* Score circle */}
                    <div
                      className={cn(
                        'flex size-11 shrink-0 flex-col items-center justify-center rounded-xl text-center',
                        attempt.passed ? 'bg-emerald-500/10' : 'bg-red-500/10'
                      )}
                    >
                      <span
                        className={cn(
                          'text-sm leading-tight font-bold tabular-nums',
                          attempt.passed ? 'text-emerald-400' : 'text-red-400'
                        )}
                      >
                        {attempt.score}
                      </span>
                      <span className="text-[8px] font-medium text-text-quaternary">
                        %
                      </span>
                    </div>
                    {/* Info */}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">
                        {attempt.quizTitle}
                      </p>
                      <p className="truncate text-[11px] text-text-tertiary">
                        {attempt.courseTitle}
                      </p>
                    </div>
                    {/* Badge */}
                    <span
                      className={cn(
                        'shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase',
                        attempt.passed
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : 'bg-red-500/10 text-red-400'
                      )}
                    >
                      {attempt.passed ? t('passed') : t('failed')}
                    </span>
                  </div>
                  {/* Score bar */}
                  <div className="h-1 bg-secondary">
                    <div
                      className={cn(
                        'h-full transition-all duration-500',
                        attempt.passed ? 'bg-emerald-400' : 'bg-red-400'
                      )}
                      style={{ width: `${attempt.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border py-10">
              <GraduationCap className="size-6 text-text-quaternary" />
              <p className="max-w-xs text-center text-sm text-text-tertiary">
                {t('noQuizAttempts')}
              </p>
            </div>
          )}
        </div>
      </div>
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
                {review.userAvatar ? (
                  <img
                    src={review.userAvatar}
                    alt={review.userName}
                    className="size-8 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-xs font-bold text-blue-400">
                    {review.userName.charAt(0).toUpperCase()}
                  </div>
                )}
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
                  {enrollment.userAvatar ? (
                    <img
                      src={enrollment.userAvatar}
                      alt={enrollment.userName}
                      className="size-7 shrink-0 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-violet-500/10 text-[11px] font-bold text-violet-400">
                      {enrollment.userName.charAt(0).toUpperCase()}
                    </div>
                  )}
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
  studentData,
}: {
  role: string
  adminData: IAdminDashboardResponseDto | null
  instructorData: IInstructorDashboardResponseDto | null
  studentData: IStudentDashboardResponseDto | null
}) {
  const t = useTranslations('dashboard')
  const isAdmin = role === 'admin'
  const isInstructor = role === 'instructor'

  const subtitle = isAdmin
    ? t('admin')
    : isInstructor
      ? t('instructorDash')
      : t('studentDash')

  const isStudent = !isAdmin && !isInstructor

  return (
    <div className={isStudent ? 'px-6 py-6 sm:px-10' : 'px-12 py-6'}>
      {/* Header — only for admin/instructor (student has built-in hero) */}
      {!isStudent && (
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">{t('title')}</h1>
            <p className="mt-0.5 text-xs text-text-tertiary">{subtitle}</p>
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
      )}

      {/* Content */}
      {isAdmin && adminData ? (
        <AdminInstructorTabs
          adminData={adminData}
          instructorData={instructorData}
        />
      ) : isInstructor && instructorData ? (
        <InstructorDashboardView data={instructorData} />
      ) : isStudent ? (
        <StudentDashboardView
          data={
            studentData ?? {
              totalEnrolled: 0,
              totalCompleted: 0,
              totalInProgress: 0,
              averageProgress: 0,
              courses: [],
              recentActivity: [],
              quizAttempts: [],
            }
          }
        />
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
