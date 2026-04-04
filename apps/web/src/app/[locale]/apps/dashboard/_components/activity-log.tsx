'use client'

import type { IAdminDashboardResponseDto } from '@/src/types/models'
import { cn } from '@workspace/ui/lib/utils'
import {
  BookOpen,
  GraduationCap,
  Search,
  Star,
  Trophy,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useMemo, useState } from 'react'

/* ─── Types ───────────────────────────────────────────── */

type ActivityType = 'enrollment' | 'review' | 'top-course'
type Filter = 'all' | 'enrollment' | 'review'

interface ActivityItem {
  id: string
  type: ActivityType
  user: string
  course: string
  date: Date
  meta?: { rating?: number; comment?: string }
}

/* ─── Build activities from dashboard data ────────────── */

function buildActivities(data: IAdminDashboardResponseDto): ActivityItem[] {
  const items: ActivityItem[] = []

  for (const e of data.recentEnrollments) {
    items.push({
      id: `enroll-${e.globalId}`,
      type: 'enrollment',
      user: e.userName,
      course: e.courseTitle,
      date: new Date(e.enrolledAt),
    })
  }

  if ('recentReviews' in data && Array.isArray((data as Record<string, unknown>).recentReviews)) {
    for (const r of (data as Record<string, unknown[]>).recentReviews as Array<{ globalId: string; userName: string; courseTitle: string; createdAt: string; rating: number; comment: string }>) {
      items.push({
        id: `review-${r.globalId}`,
        type: 'review',
        user: r.userName,
        course: r.courseTitle,
        date: new Date(r.createdAt),
        meta: { rating: r.rating, comment: r.comment },
      })
    }
  }

  return items.sort((a, b) => b.date.getTime() - a.date.getTime())
}

/* ─── Group by date ───────────────────────────────────── */

function groupByDate(
  items: ActivityItem[],
  labels: { today: string; yesterday: string }
) {
  const now = new Date()
  const todayStr = now.toDateString()
  const yesterday = new Date(now)
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayStr = yesterday.toDateString()

  const groups: { label: string; items: ActivityItem[] }[] = []
  const map = new Map<string, ActivityItem[]>()

  for (const item of items) {
    const ds = item.date.toDateString()
    let label: string
    if (ds === todayStr) label = labels.today
    else if (ds === yesterdayStr) label = labels.yesterday
    else label = item.date.toLocaleDateString()

    if (!map.has(label)) {
      map.set(label, [])
      groups.push({ label, items: map.get(label)! })
    }
    map.get(label)!.push(item)
  }

  return groups
}

/* ─── Config ──────────────────────────────────────────── */

const typeConfig = {
  enrollment: {
    icon: GraduationCap,
    bg: 'bg-primary',
  },
  review: {
    icon: Star,
    bg: 'bg-amber-500',
  },
  'top-course': {
    icon: Trophy,
    bg: 'bg-emerald-500',
  },
} as const

/* ─── Main Component ─────────────────────────────────── */

export function ActivityLog({
  data,
}: {
  data: IAdminDashboardResponseDto
}) {
  const t = useTranslations('dashboard')
  const [filter, setFilter] = useState<Filter>('all')
  const [search, setSearch] = useState('')

  const allActivities = useMemo(() => buildActivities(data), [data])

  const filtered = useMemo(() => {
    let items = allActivities
    if (filter !== 'all') items = items.filter((i) => i.type === filter)
    if (search.trim()) {
      const q = search.toLowerCase()
      items = items.filter(
        (i) =>
          i.user.toLowerCase().includes(q) ||
          i.course.toLowerCase().includes(q)
      )
    }
    return items
  }, [allActivities, filter, search])

  const groups = useMemo(
    () =>
      groupByDate(filtered, {
        today: t('today'),
        yesterday: t('yesterday'),
      }),
    [filtered, t]
  )

  const filters: { key: Filter; label: string }[] = [
    { key: 'all', label: t('allActivity') },
    { key: 'enrollment', label: t('enrollmentActivity') },
    { key: 'review', label: t('reviewActivity') },
  ]

  const counts = useMemo(() => {
    const c = { all: allActivities.length, enrollment: 0, review: 0 }
    for (const item of allActivities) {
      if (item.type === 'enrollment') c.enrollment++
      if (item.type === 'review') c.review++
    }
    return c
  }, [allActivities])

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1 rounded-xl border border-border bg-background p-1">
          {filters.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={cn(
                'flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-medium transition-colors',
                filter === key
                  ? 'bg-accent text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {label}
              <span
                className={cn(
                  'flex size-4.5 items-center justify-center rounded-full text-[9px] font-bold',
                  filter === key
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-text-tertiary'
                )}
              >
                {counts[key]}
              </span>
            </button>
          ))}
        </div>

        <div className="relative ml-auto w-52">
          <Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-text-tertiary" />
          <input
            className="w-full rounded-lg border border-transparent bg-input py-1.75 pr-3 pl-8 text-xs text-foreground outline-none placeholder:text-text-tertiary hover:border-border-hover focus:border-primary focus:shadow-xs"
            placeholder={t('searchActivity')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Timeline */}
      {groups.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-12">
          <BookOpen className="size-10 text-text-quaternary" />
          <p className="text-sm text-text-tertiary">{t('noActivity')}</p>
        </div>
      ) : (
        <div className="space-y-8">
          {groups.map((group) => (
            <div key={group.label}>
              {/* Date label */}
              <div className="mb-4 flex items-center gap-3">
                <span className="text-[11px] font-semibold tracking-wider text-text-quaternary uppercase">
                  {group.label}
                </span>
                <div className="h-px flex-1 bg-border" />
              </div>

              {/* Timeline items */}
              <div className="relative ml-6">
                {/* Vertical line */}
                <div className="absolute top-5 bottom-5 left-4.75 w-0.5 bg-border" />

                <div className="space-y-0">
                  {group.items.map((item) => {
                    const config = typeConfig[item.type]
                    const Icon = config.icon

                    return (
                      <div
                        key={item.id}
                        className="relative flex items-start gap-5 pb-8 last:pb-0"
                      >
                        {/* Circle icon */}
                        <div
                          className={cn(
                            'relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full text-white shadow-md',
                            config.bg
                          )}
                        >
                          <Icon className="size-5" />
                        </div>

                        {/* Content card */}
                        <div className="min-w-0 flex-1 rounded-xl border border-border bg-background px-4 py-3 transition-colors hover:border-border-hover">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              {item.type === 'enrollment' ? (
                                <>
                                  <p className="text-sm font-semibold text-foreground">
                                    {t('enrollmentActivity')}
                                  </p>
                                  <p className="mt-0.5 text-xs text-muted-foreground">
                                    <span className="font-medium text-foreground">
                                      {item.user}
                                    </span>{' '}
                                    {t('enrollmentActivity').toLowerCase()}{' '}
                                    <span className="font-medium text-primary">
                                      {item.course}
                                    </span>
                                  </p>
                                </>
                              ) : (
                                <>
                                  <p className="text-sm font-semibold text-foreground">
                                    {t('reviewActivity')}
                                  </p>
                                  <p className="mt-0.5 text-xs text-muted-foreground">
                                    <span className="font-medium text-foreground">
                                      {item.user}
                                    </span>{' '}
                                    {t('reviewActivity').toLowerCase()}{' '}
                                    <span className="font-medium text-primary">
                                      {item.course}
                                    </span>
                                  </p>
                                  {item.meta?.rating && (
                                    <div className="mt-1.5 flex items-center gap-1">
                                      {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                          key={star}
                                          className={cn(
                                            'size-3.5',
                                            star <= item.meta!.rating!
                                              ? 'fill-yellow-400 text-yellow-400'
                                              : 'text-text-quaternary'
                                          )}
                                        />
                                      ))}
                                    </div>
                                  )}
                                  {item.meta?.comment && (
                                    <p className="mt-1 text-xs italic text-text-tertiary">
                                      &ldquo;{item.meta.comment}&rdquo;
                                    </p>
                                  )}
                                </>
                              )}
                            </div>

                            {/* Time */}
                            <span className="shrink-0 text-[11px] tabular-nums text-text-quaternary">
                              {item.date.toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
