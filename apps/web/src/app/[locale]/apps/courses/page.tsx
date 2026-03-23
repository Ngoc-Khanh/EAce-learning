'use client'

import { ExploreSidebar } from '@/src/components/layouts/apps/courses/explore-sidebar'
import { COURSE_DETAIL_ROUTE } from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n'
import { useExploreCoursesStore } from '@/src/stores/explore-courses'
import { CourseLevels } from '@/src/types/models'
import { cn } from '@workspace/ui/lib/utils'
import { BookOpen, Loader2, Search, User } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect } from 'react'

const levelConfig: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  [CourseLevels.BEGINNER]: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', dot: 'bg-emerald-400' },
  [CourseLevels.INTERMEDIATE]: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', dot: 'bg-amber-400' },
  [CourseLevels.ADVANCED]: { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/20', dot: 'bg-rose-400' },
}

export default function CoursesPage() {
  const t = useTranslations('courses')

  const {
    courses,
    isLoading,
    page,
    totalPages,
    search,
    categorySlug,
    level,
    priceRange,
    setSearch,
    setPage,
    fetchCourses,
    fetchCategories,
  } = useExploreCoursesStore()

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => fetchCourses(), 500)
    return () => clearTimeout(timer)
  }, [search])

  // Fetch on filter/page change
  useEffect(() => {
    fetchCourses()
  }, [page, categorySlug, level])

  const formatPrice = (price: number) =>
    price > 0 ? `${Math.round(price).toLocaleString('vi-VN')}đ` : t('free')

  // Client-side price filter (API doesn't support it)
  const filteredCourses = courses.filter((course) => {
    if (priceRange === 'free') return course.price === 0
    if (priceRange === 'paid') return course.price > 0
    return true
  })

  return (
    <>
      <ExploreSidebar />
      <div className="relative flex min-w-0 shrink-0 grow flex-col overflow-y-auto bg-background">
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
            <div className="flex items-center justify-center py-16">
              <Loader2 className="size-5 animate-spin text-muted-foreground" />
            </div>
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
                    className="group relative col-span-1 flex cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-card pb-2 transition-all duration-200 hover:shadow-lg"
                  >
                    {/* Header: icon + title + category */}
                    <div className="flex h-16.5 shrink-0 items-center gap-3 px-3.5 pt-3.5 pb-3">
                      <div className="relative shrink-0">
                        <div className="flex size-10 items-center justify-center overflow-hidden rounded-xl bg-secondary">
                          {course.thumbnail ? (
                            <img
                              src={course.thumbnail}
                              alt={course.title}
                              className="size-full object-cover"
                            />
                          ) : (
                            <BookOpen className="size-5 text-muted-foreground" />
                          )}
                        </div>
                        {(() => {
                          const lc = levelConfig[course.level]
                          return (
                            <span
                              className={cn(
                                'absolute -right-1 -bottom-1 flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[9px] leading-none font-semibold',
                                lc
                                  ? `${lc.bg} ${lc.text} ${lc.border}`
                                  : 'border-border bg-card text-text-tertiary'
                              )}
                            >
                              <span className={cn('size-1.5 rounded-full', lc?.dot || 'bg-text-tertiary')} />
                              {t(course.level.toLowerCase() as 'beginner' | 'intermediate' | 'advanced')}
                            </span>
                          )
                        })()}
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
                    <div className="h-22.5 px-3.5 text-xs leading-normal text-text-tertiary">
                      <p className="line-clamp-4 group-hover:line-clamp-2">
                        {course.description}
                      </p>
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute right-0 bottom-0 left-0 hidden bg-linear-to-t from-card from-60% to-transparent p-3.5 pt-8 group-hover:flex">
                      <div className="flex w-full items-center justify-between">
                        <span className="flex items-center gap-1 text-xs text-text-tertiary">
                          <User className="size-3" />
                          {course.instructor.firstName}{' '}
                          {course.instructor.lastName}
                        </span>
                        <span className="text-sm font-bold text-primary">
                          {formatPrice(course.price)}
                        </span>
                      </div>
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
