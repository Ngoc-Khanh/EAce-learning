'use client'

import { MY_COURSES_MANAGE_ROUTE } from '@/src/lib/consts/routes'
import type { CreatedCourse } from '@/src/types/models'
import { CourseStatuses } from '@/src/types/models'
import { cn } from '@workspace/ui/lib/utils'
import { BookOpen, GraduationCap, Settings, Star, Users } from 'lucide-react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/src/lib/i18n'

type ManagedCourseCardProps = {
  course: CreatedCourse
}

const statusConfig: Record<string, { label: string; bg: string; text: string }> = {
  [CourseStatuses.DRAFT]: { label: 'draft', bg: 'bg-amber-500/10', text: 'text-amber-400' },
  [CourseStatuses.PUBLISHED]: { label: 'published', bg: 'bg-emerald-500/10', text: 'text-emerald-400' },
  [CourseStatuses.ARCHIVED]: { label: 'archived', bg: 'bg-zinc-500/10', text: 'text-zinc-400' },
}

const ManagedCourseCard = ({ course }: ManagedCourseCardProps) => {
  const t = useTranslations('courses')
  const td = useTranslations('dashboard')
  const statusCfg = statusConfig[course.status]

  return (
    <Link
      href={MY_COURSES_MANAGE_ROUTE(course.slug)}
      className="group relative col-span-1 inline-flex h-40 cursor-pointer flex-col rounded-xl border border-border bg-card transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-border-hover hover:bg-popover hover:shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
    >
      {/* Header */}
      <div className="flex shrink-0 items-center gap-3 p-3.5 pb-2.5">
        <div className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary">
          {course.thumbnail ? (
            <Image
              src={course.thumbnail}
              alt={course.title}
              fill
              sizes="40px"
              className="object-cover"
            />
          ) : (
            <BookOpen className="size-5 text-muted-foreground" />
          )}
        </div>
        <div className="w-0 grow">
          <div className="mr-6 truncate text-sm leading-5 font-semibold text-foreground transition-colors group-hover:text-white">
            {course.title}
          </div>
          {statusCfg && (
            <span
              className={cn(
                'mt-0.5 inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] leading-3 font-semibold',
                statusCfg.bg,
                statusCfg.text,
              )}
            >
              {t(`status.${statusCfg.label}`, { defaultValue: course.status })}
            </span>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grow px-3.5">
        <div className="flex items-center gap-4 text-xs text-text-tertiary">
          <span className="flex items-center gap-1">
            <Users className="size-3" />
            {course.totalEnrollments} {td('enrollments')}
          </span>
          {course.averageRating > 0 && (
            <span className="flex items-center gap-1">
              <Star className="size-3 fill-yellow-400 text-yellow-400" />
              {course.averageRating}
            </span>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between px-3.5 pb-3.5">
        <span className="text-[10px] font-medium text-text-quaternary">
          {course.totalReviews} {td('reviews')}
        </span>
        <span className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
          <Settings className="size-3" />
          {td('manage')}
        </span>
      </div>
    </Link>
  )
}

export default ManagedCourseCard
