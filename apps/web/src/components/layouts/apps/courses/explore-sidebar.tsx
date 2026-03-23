'use client'

import { useExploreCoursesStore } from '@/src/stores/explore-courses'
import { cn } from '@workspace/ui/lib/utils'
import { BarChart3, DollarSign, GraduationCap, Layers } from 'lucide-react'
import { useTranslations } from 'next-intl'

const levels = [
  { value: '', key: 'allLevels' },
  { value: 'BEGINNER', key: 'beginner' },
  { value: 'INTERMEDIATE', key: 'intermediate' },
  { value: 'ADVANCED', key: 'advanced' },
] as const

const priceRanges = [
  { value: 'all' as const, key: 'allPrice' },
  { value: 'free' as const, key: 'freeOnly' },
  { value: 'paid' as const, key: 'paidOnly' },
] as const

export function ExploreSidebar() {
  const t = useTranslations('courses')

  const {
    categories,
    categorySlug,
    level,
    priceRange,
    setCategorySlug,
    setLevel,
    setPriceRange,
  } = useExploreCoursesStore()

  return (
    <div className="w-60 shrink-0 overflow-y-auto border-r border-border px-3 pt-5 pb-4">
      {/* Categories */}
      <div>
        <div className="flex items-center gap-1.5 px-3 pb-2">
          <Layers className="size-3.5 text-text-quaternary" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-quaternary">
            {t('category')}
          </span>
        </div>
        <div className="space-y-0.5">
          <button
            type="button"
            onClick={() => setCategorySlug('')}
            className={cn(
              'flex w-full items-center rounded-lg px-3 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground',
              !categorySlug && 'bg-accent font-medium text-foreground',
            )}
          >
            <GraduationCap className="mr-2 size-3.5 opacity-60" />
            {t('allCategories')}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.globalId}
              type="button"
              onClick={() => setCategorySlug(cat.slug)}
              className={cn(
                'flex w-full items-center rounded-lg px-3 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground',
                categorySlug === cat.slug &&
                  'bg-accent font-medium text-foreground',
              )}
            >
              <span className="truncate">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Level */}
      <div className="mt-6">
        <div className="flex items-center gap-1.5 px-3 pb-2">
          <BarChart3 className="size-3.5 text-text-quaternary" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-quaternary">
            {t('level')}
          </span>
        </div>
        <div className="space-y-0.5">
          {levels.map((l) => (
            <button
              key={l.value}
              type="button"
              onClick={() => setLevel(l.value)}
              className={cn(
                'flex w-full items-center rounded-lg px-3 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground',
                level === l.value &&
                  'bg-accent font-medium text-foreground',
              )}
            >
              {t(l.key)}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="mt-6">
        <div className="flex items-center gap-1.5 px-3 pb-2">
          <DollarSign className="size-3.5 text-text-quaternary" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-quaternary">
            {t('price', { defaultValue: 'Giá' })}
          </span>
        </div>
        <div className="space-y-0.5">
          {priceRanges.map((p) => (
            <button
              key={p.value}
              type="button"
              onClick={() => setPriceRange(p.value)}
              className={cn(
                'flex w-full items-center rounded-lg px-3 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground',
                priceRange === p.value &&
                  'bg-accent font-medium text-foreground',
              )}
            >
              {t(p.key)}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
