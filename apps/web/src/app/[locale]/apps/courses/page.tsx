'use client'

import { ExploreSidebar } from '@/src/components/layouts/apps/courses/explore-sidebar'
import { CourseGridSkeleton } from '@/src/components/shared/skeletons/course-card-skeleton'
import { COURSE_DETAIL_ROUTE } from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n'
import { useExploreCoursesStore } from '@/src/stores/explore-courses'
import { CourseLevels } from '@/src/types/models'
import { cn } from '@workspace/ui/lib/utils'
import { BookOpen, CheckCircle2, Search, Star, User } from 'lucide-react'
import Image from 'next/image'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { api } from '@/src/lib/services/api'

const levelConfig: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  [CourseLevels.BEGINNER]: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', dot: 'bg-emerald-400' },
  [CourseLevels.INTERMEDIATE]: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', dot: 'bg-amber-400' },
  [CourseLevels.ADVANCED]: { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/20', dot: 'bg-rose-400' },
}

export default function CoursesPage() {
  const t = useTranslations('courses')
  const { data: session } = useSession()
  const token = session?.user?.accessToken

  const {
    courses,
    isLoading,
    page,
    totalPages,
    search,
    categorySlugs,
    levels,
    priceMin,
    priceMax,
    minRating,
    setSearch,
    setPage,
    fetchCourses,
    fetchCategories,
  } = useExploreCoursesStore()

  const [enrolledSlugs, setEnrolledSlugs] = useState<Set<string>>(new Set())

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  // Fetch enrolled courses to mark them
  useEffect(() => {
    if (!token) return
    api
      .get<{ courses: { slug: string }[] }>(
        '/eace-learning/enrollments/my-courses',
        { token },
      )
      .then((res) => {
        if (res.success && res.data) {
          setEnrolledSlugs(new Set(res.data.courses.map((c) => c.slug)))
        }
      })
  }, [token])

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => fetchCourses(), 500)
    return () => clearTimeout(timer)
  }, [search])

  // Fetch on filter/page change
  useEffect(() => {
    fetchCourses()
  }, [page, categorySlugs, levels])

  const formatPrice = (price: number) =>
    price > 0 ? `${Math.round(price).toLocaleString('vi-VN')}đ` : t('free')

  // Client-side filters (price, rating, multi-category, multi-level)
  const filteredCourses = courses.filter((course) => {
    if (course.price < priceMin || course.price > priceMax) return false
    if (minRating !== null && course.averageRating < minRating) return false
    if (categorySlugs.length > 1 && !categorySlugs.includes(course.category.slug)) return false
    if (levels.length > 1 && !levels.includes(course.level)) return false
    return true
  })

  return (
    <>
      <ExploreSidebar />
      <div className="relative flex min-w-0 grow flex-col overflow-y-auto bg-background">
        {/* Header: search only (categories moved to sidebar) */}
        <div className="sticky top-0 z-10 flex items-center justify-between bg-background px-8 pt-4 pb-2">
          <h2 className="text-lg font-semibold text-foreground">
            {t('title')}
          </h2>
          <div className="relative w-50 shrink-0">
            <Search className="absolute top-1/2 left-2 size-4 -translate-y-1/2 text-text-tertiary" />
            <input
              className="w-full rounded-lg border border-transparent bg-input py-1.75 pr-3 pl-7 text-sm text-foreground outline-none placeholder:text-text-tertiary hover:border-border-hover focus:border-primary focus:shadow-xs"
              placeholder={t('search')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Content */}
        <div className="grow px-8 pt-2 pb-8">
          {isLoading ? (
            <CourseGridSkeleton />
          ) : filteredCourses.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-16">
              <BookOpen className="size-8 text-text-quaternary" />
              <p className="text-sm text-text-tertiary">{t('noResults')}</p>
            </div>
          ) : (
            <>
              <nav className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {filteredCourses.map((course) => (
                  <Link
                    key={course.globalId}
                    href={COURSE_DETAIL_ROUTE(course.slug)}
                    className="group relative col-span-1 flex cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:border-border-hover hover:shadow-lg"
                  >
                    {/* Header: thumbnail + title + category */}
                    <div className="flex shrink-0 items-center gap-3 px-3.5 pt-3.5 pb-2">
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
                        <div className="truncate text-sm leading-5 font-semibold text-foreground">
                          {course.title}
                        </div>
                        <div className="text-[10px] leading-4.5 font-medium text-text-tertiary">
                          {course.category.name}
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="min-h-12 px-3.5 text-xs leading-relaxed text-text-tertiary">
                      <p className="line-clamp-3">
                        {course.description}
                      </p>
                    </div>

                    {/* Footer: level + instructor + price/enrolled */}
                    <div className="mt-auto flex items-center gap-2 border-t border-border px-3.5 py-2.5">
                      {/* Level badge */}
                      {(() => {
                        const lc = levelConfig[course.level]
                        return (
                          <span
                            className={cn(
                              'flex shrink-0 items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] leading-none font-semibold',
                              lc
                                ? `${lc.bg} ${lc.text}`
                                : 'bg-secondary text-text-tertiary',
                            )}
                          >
                            <span className={cn('size-1.5 rounded-full', lc?.dot || 'bg-text-tertiary')} />
                            {t(course.level.toLowerCase() as 'beginner' | 'intermediate' | 'advanced')}
                          </span>
                        )
                      })()}

                      <span className="flex min-w-0 flex-1 items-center gap-1 text-[11px] text-text-quaternary">
                        <User className="size-3 shrink-0" />
                        <span className="truncate">
                          {course.instructor.firstName} {course.instructor.lastName}
                        </span>
                      </span>

                      {course.averageRating > 0 && (
                        <span className="flex shrink-0 items-center gap-0.5 text-[11px] tabular-nums text-text-tertiary">
                          <Star className="size-3 fill-yellow-400 text-yellow-400" />
                          {course.averageRating}
                        </span>
                      )}

                      {enrolledSlugs.has(course.slug) ? (
                        <span className="flex shrink-0 items-center gap-1 rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-400">
                          <CheckCircle2 className="size-3" />
                          {t('enrolled')}
                        </span>
                      ) : (
                        <span className="shrink-0 text-sm font-bold tabular-nums text-primary">
                          {formatPrice(course.price)}
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </nav>

              {totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage(page - 1)}
                    className="h-8 rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {t('prev')}
                  </button>
                  <span className="text-sm text-text-tertiary tabular-nums">
                    {t('page', { page, total: totalPages })}
                  </span>
                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage(page + 1)}
                    className="h-8 rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {t('next')}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  )
}
