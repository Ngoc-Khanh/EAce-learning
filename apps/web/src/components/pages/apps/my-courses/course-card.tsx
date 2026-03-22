'use client'

import { cn } from '@workspace/ui/lib/utils'
import { BookOpen, MoreHorizontal } from 'lucide-react'

export type Course = {
  globalId: string
  title: string
  slug: string
  thumbnail: string | null
  progress: number
  totalLessons: number
  completedLessons: number
  enrolledAt: string
  category?: { name: string; slug: string }
}

type CourseCardProps = {
  course: Course
}

const getProgressColor = (progress: number) => {
  if (progress === 0) return 'bg-[#3A3A3E]'
  if (progress < 30) return 'bg-linear-to-r from-[#EF4444] to-[#F97316]'
  if (progress < 70) return 'bg-linear-to-r from-[#F59E0B] to-[#EAB308]'
  if (progress < 100) return 'bg-linear-to-r from-[#22C55E] to-[#4ADE80]'
  return 'bg-linear-to-r from-[#10B981] to-[#34D399]'
}

const getProgressTextColor = (progress: number) => {
  if (progress === 0) return 'text-[#6B6B76]'
  if (progress < 30) return 'text-[#F87171]'
  if (progress < 70) return 'text-[#FBBF24]'
  return 'text-[#4ADE80]'
}

const CourseCard = ({ course }: CourseCardProps) => {
  return (
    <div className="group relative col-span-1 inline-flex h-40 cursor-pointer flex-col rounded-xl border border-[#2A2A2E] bg-[#212124] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#3A3A3E] hover:bg-[#252528] hover:shadow-[0_8px_24px_rgba(0,0,0,0.4)]">
      {/* Header */}
      <div className="flex shrink-0 items-center gap-3 p-3.5 pb-2.5">
        <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-[#2A2A2E] to-[#232326]">
          {course.thumbnail ? (
            <img
              src={course.thumbnail}
              alt={course.title}
              className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <BookOpen className="size-5 text-[#7B7B85]" />
          )}
        </div>
        <div className="w-0 grow">
          <div className="truncate text-sm leading-5 font-semibold text-[#E0E0E3] transition-colors group-hover:text-white">
            {course.title}
          </div>
          <div className="mt-0.5 flex items-center gap-1 text-[10px] leading-4 font-medium text-[#6B6B76]">
            <span className="truncate">
              {course.completedLessons}/{course.totalLessons} bài học
            </span>
            <span className="text-[#4A4A52]">·</span>
            <span className="truncate">
              {new Date(course.enrolledAt).toLocaleDateString('vi-VN')}
            </span>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="mt-auto px-3.5 pb-3.5">
        <div className="mb-1.5 flex items-center justify-between text-[10px] font-medium text-[#6B6B76]">
          <span>Tiến độ</span>
          <span
            className={cn(
              'tabular-nums',
              getProgressTextColor(course.progress)
            )}
          >
            {course.progress}%
          </span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-[#2A2A2E]">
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
      <div className="absolute top-2 right-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <div className="flex size-7 items-center justify-center rounded-lg bg-[#2A2A2E]/80 backdrop-blur-sm transition-colors hover:bg-[#3A3A3E]">
          <MoreHorizontal className="size-3.5 text-[#9B9BA0]" />
        </div>
      </div>
    </div>
  )
}

export default CourseCard
