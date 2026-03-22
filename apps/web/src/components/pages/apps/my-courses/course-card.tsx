'use client'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@workspace/ui/components/dropdown-menu'
import { cn } from '@workspace/ui/lib/utils'
import { BookOpen, ExternalLink, MoreHorizontal, Trash2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Link } from 'src/lib/i18n'

export type Course = {
  globalId: string
  title: string
  slug: string
  thumbnail: string | null
  progress: number
  totalLessons: number
  completedLessons: number
  enrolledAt: string
  description?: string | null
  category?: { name: string; slug: string }
}

type CourseCardProps = {
  course: Course
}

const getProgressColor = (progress: number) => {
  if (progress === 0) return 'bg-secondary'
  if (progress < 30) return 'bg-linear-to-r from-[#EF4444] to-[#F97316]'
  if (progress < 70) return 'bg-linear-to-r from-[#F59E0B] to-[#EAB308]'
  if (progress < 100) return 'bg-linear-to-r from-[#22C55E] to-[#4ADE80]'
  return 'bg-linear-to-r from-[#10B981] to-[#34D399]'
}

const getProgressTextColor = (progress: number) => {
  if (progress === 0) return 'text-text-tertiary'
  if (progress < 30) return 'text-[#F87171]'
  if (progress < 70) return 'text-[#FBBF24]'
  return 'text-[#4ADE80]'
}

const CourseCard = ({ course }: CourseCardProps) => {
  const t = useTranslations('courses')

  return (
    <Link
      href={`/apps/my-courses/${course.slug}`}
      className="group relative col-span-1 inline-flex h-40 cursor-pointer flex-col rounded-xl border border-border bg-card transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-border-hover hover:bg-popover hover:shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
    >
      {/* Header */}
      <div className="flex shrink-0 items-center gap-3 p-3.5 pb-2.5">
        <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary">
          {course.thumbnail ? (
            <img
              src={course.thumbnail}
              alt={course.title}
              className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <BookOpen className="size-5 text-muted-foreground" />
          )}
        </div>
        <div className="w-0 grow">
          <div className="mr-6 truncate text-sm leading-5 font-semibold text-foreground transition-colors group-hover:text-white">
            {course.title}
          </div>
          <div className="mt-0.5 flex items-center gap-1 text-[10px] leading-4 font-medium text-text-tertiary">
            <span className="truncate">
              {course.completedLessons}/{course.totalLessons} bài học
            </span>
            <span className="text-text-quaternary">·</span>
            <span className="truncate">
              {new Date(course.enrolledAt).toLocaleDateString('vi-VN')}
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      {course.description && (
        <div className="px-3.5 text-xs leading-normal text-text-tertiary">
          <p className="line-clamp-2">{course.description}</p>
        </div>
      )}

      {/* Progress */}
      <div className="mt-auto px-3.5 pb-3.5">
        <div className="mb-1.5 flex items-center justify-between text-[10px] font-medium text-text-tertiary">
          <span>{t('progress')}</span>
          <span
            className={cn(
              'tabular-nums',
              getProgressTextColor(course.progress)
            )}
          >
            {course.progress}%
          </span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-secondary">
          <div
            className={cn(
              'h-full rounded-full transition-all duration-500 ease-out',
              getProgressColor(course.progress)
            )}
            style={{ width: `${Math.max(course.progress, 2)}%` }}
          />
        </div>
      </div>

      {/* Hover menu */}
      <div
        className="absolute top-2 right-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        onClick={(e) => e.preventDefault()}
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex size-7 items-center justify-center rounded-lg bg-secondary/80 backdrop-blur-sm transition-colors hover:bg-border-hover"
            >
              <MoreHorizontal className="size-3.5 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuItem asChild>
              <Link href={`/apps/courses/${course.slug}`}>
                <ExternalLink className="mr-2 size-4" />
                {t('courseContent')}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive">
              <Trash2 className="mr-2 size-4" />
              {t('unenroll', { defaultValue: 'Unenroll' })}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </Link>
  )
}

export default CourseCard
