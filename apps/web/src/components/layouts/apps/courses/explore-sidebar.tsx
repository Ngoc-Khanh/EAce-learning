'use client'

import {
  PRICE_MAX,
  PRICE_MIN,
  useExploreCoursesStore,
} from '@/src/stores/explore-courses'
import { Checkbox } from '@workspace/ui/components/checkbox'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@workspace/ui/components/collapsible'
import { Input } from '@workspace/ui/components/input'
import { Label } from '@workspace/ui/components/label'
import { Slider } from '@workspace/ui/components/slider'
import { cn } from '@workspace/ui/lib/utils'
import {
  BarChart3,
  ChevronDown,
  DollarSign,
  Layers,
  type LucideIcon,
  RotateCcw,
  Star,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import { type ReactNode, useEffect, useState } from 'react'

/* ─── Collapsible filter section ─────────────────────────── */

function FilterSection({
  title,
  icon: Icon,
  children,
  badge,
}: {
  title: string
  icon: LucideIcon
  children: ReactNode
  badge?: number | string
}) {
  return (
    <Collapsible defaultOpen>
      <CollapsibleTrigger className="group flex w-full items-center justify-between px-4 py-2.5">
        <h3 className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-text-quaternary">
          <Icon className="size-3.5" />
          {title}
        </h3>
        <div className="flex items-center gap-1.5">
          {badge != null && (
            <span className="flex size-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
              {badge}
            </span>
          )}
          <ChevronDown className="size-3.5 text-text-quaternary transition-transform group-data-[state=open]:rotate-180" />
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent className="px-4 pb-3">
        {children}
      </CollapsibleContent>
    </Collapsible>
  )
}

/* ─── Price range filter ─────────────────────────────────── */

function PriceRangeFilter() {
  const t = useTranslations('courses')
  const { priceMin, priceMax, setPriceRange } = useExploreCoursesStore()

  const [localRange, setLocalRange] = useState([priceMin, priceMax])

  useEffect(() => {
    setLocalRange([priceMin, priceMax])
  }, [priceMin, priceMax])

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localRange[0] !== priceMin || localRange[1] !== priceMax) {
        setPriceRange(localRange[0]!, localRange[1]!)
      }
    }, 300)
    return () => clearTimeout(timer)
  }, [localRange])

  const formatVND = (v: number) =>
    v >= PRICE_MAX
      ? `${(v / 1_000_000).toFixed(0)}M+`
      : v === 0
        ? '0'
        : `${(v / 1_000).toFixed(0)}K`

  const isFiltered = priceMin > PRICE_MIN || priceMax < PRICE_MAX

  return (
    <FilterSection
      title={t('price')}
      icon={DollarSign}
      badge={isFiltered ? '!' : undefined}
    >
      <div className="mb-3 flex gap-1">
        {[
          { label: t('allPrice'), min: PRICE_MIN, max: PRICE_MAX },
          { label: t('freeOnly'), min: 0, max: 0 },
          { label: '< 500K', min: 0, max: 500_000 },
        ].map((preset) => {
          const active =
            localRange[0] === preset.min && localRange[1] === preset.max
          return (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setLocalRange([preset.min, preset.max])
                setPriceRange(preset.min, preset.max)
              }}
              className={cn(
                'rounded-md px-2 py-1 text-[11px] font-medium transition-colors',
                active
                  ? 'bg-accent text-foreground'
                  : 'text-text-tertiary hover:bg-accent hover:text-muted-foreground',
              )}
            >
              {preset.label}
            </button>
          )
        })}
      </div>

      <Slider
        min={PRICE_MIN}
        max={PRICE_MAX}
        step={100_000}
        value={localRange}
        onValueChange={(v) => setLocalRange(v)}
        className="mb-3"
      />

      <div className="flex items-center gap-2">
        <div className="flex-1">
          <Label className="text-[10px] text-text-quaternary">Min</Label>
          <Input
            type="number"
            min={PRICE_MIN}
            max={localRange[1]}
            value={localRange[0]}
            onChange={(e) =>
              setLocalRange([Number(e.target.value), localRange[1]!])
            }
            className="h-7 text-xs"
          />
        </div>
        <span className="mt-4 text-text-quaternary">—</span>
        <div className="flex-1">
          <Label className="text-[10px] text-text-quaternary">Max</Label>
          <Input
            type="number"
            min={localRange[0]}
            max={PRICE_MAX}
            value={localRange[1]}
            onChange={(e) =>
              setLocalRange([localRange[0]!, Number(e.target.value)])
            }
            className="h-7 text-xs"
          />
        </div>
      </div>
      <div className="mt-1 flex justify-between text-[10px] text-text-quaternary">
        <span>{formatVND(localRange[0]!)}</span>
        <span>{formatVND(localRange[1]!)}</span>
      </div>
    </FilterSection>
  )
}

/* ─── Rating filter ──────────────────────────────────────── */

function RatingFilter() {
  const t = useTranslations('courses')
  const { minRating, setMinRating } = useExploreCoursesStore()
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <FilterSection
      title={t('rating', { defaultValue: 'Rating' })}
      icon={Star}
      badge={minRating ? `${minRating}+` : undefined}
    >
      <div className="flex items-center gap-2">
        <div className="flex gap-0.5" onMouseLeave={() => setHovered(null)}>
          {[1, 2, 3, 4, 5].map((star) => {
            const active =
              hovered !== null
                ? hovered >= star
                : minRating !== null && minRating >= star
            return (
              <button
                key={star}
                type="button"
                onClick={() =>
                  setMinRating(minRating === star ? null : star)
                }
                onMouseEnter={() => setHovered(star)}
                className="p-0.5 transition-transform hover:scale-110"
              >
                <Star
                  className={cn(
                    'size-5',
                    active
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-text-quaternary',
                  )}
                />
              </button>
            )
          })}
        </div>
        {minRating && (
          <span className="text-[11px] text-text-tertiary">
            {minRating}+
          </span>
        )}
      </div>
    </FilterSection>
  )
}

/* ─── Main sidebar ───────────────────────────────────────── */

export function ExploreSidebar() {
  const t = useTranslations('courses')

  const {
    categories,
    categorySlugs,
    levels,
    priceMin,
    priceMax,
    minRating,
    toggleCategory,
    toggleLevel,
    resetFilters,
  } = useExploreCoursesStore()

  const hasFilters =
    categorySlugs.length > 0 ||
    levels.length > 0 ||
    priceMin > PRICE_MIN ||
    priceMax < PRICE_MAX ||
    minRating !== null

  return (
    <div className="flex w-64 shrink-0 flex-col border-r border-border">
      {/* Reset bar */}
      {hasFilters && (
        <div className="flex items-center justify-between border-b border-border px-4 py-2">
          <span className="text-[11px] font-medium text-text-tertiary">
            {t('filterActive', { defaultValue: 'Filters active' })}
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-1 text-[11px] font-medium text-primary transition-colors hover:text-primary/80"
          >
            <RotateCcw className="size-3" />
            {t('resetFilters', { defaultValue: 'Reset' })}
          </button>
        </div>
      )}

      <div className="flex-1 divide-y divide-border overflow-y-auto pt-1 pb-4">
        {/* Categories (multi) */}
        <FilterSection
          title={t('category')}
          icon={Layers}
          badge={categorySlugs.length || undefined}
        >
          <div className="space-y-0.5">
            {categories.map((cat) => {
              const checked = categorySlugs.includes(cat.slug)
              return (
                <button
                  key={cat.globalId}
                  type="button"
                  onClick={() => toggleCategory(cat.slug)}
                  className={cn(
                    'flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground',
                    checked && 'bg-accent font-medium text-foreground',
                  )}
                >
                  <Checkbox
                    checked={checked}
                    className="pointer-events-none size-3.5"
                    tabIndex={-1}
                  />
                  <span className="truncate">{cat.name}</span>
                </button>
              )
            })}
          </div>
        </FilterSection>

        {/* Level (multi) */}
        <FilterSection
          title={t('level')}
          icon={BarChart3}
          badge={levels.length || undefined}
        >
          <div className="space-y-0.5">
            {(
              [
                { value: 'BEGINNER', key: 'beginner' as const, dot: 'bg-emerald-400' },
                { value: 'INTERMEDIATE', key: 'intermediate' as const, dot: 'bg-amber-400' },
                { value: 'ADVANCED', key: 'advanced' as const, dot: 'bg-rose-400' },
              ] as const
            ).map((l) => {
              const checked = levels.includes(l.value)
              return (
                <button
                  key={l.value}
                  type="button"
                  onClick={() => toggleLevel(l.value)}
                  className={cn(
                    'flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground',
                    checked && 'bg-accent font-medium text-foreground',
                  )}
                >
                  <Checkbox
                    checked={checked}
                    className="pointer-events-none size-3.5"
                    tabIndex={-1}
                  />
                  <span className={cn('size-1.5 rounded-full', checked ? l.dot : 'bg-text-quaternary')} />
                  {t(l.key)}
                </button>
              )
            })}
          </div>
        </FilterSection>

        {/* Price Range */}
        <PriceRangeFilter />

        {/* Rating */}
        <RatingFilter />
      </div>
    </div>
  )
}
