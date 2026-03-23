'use client'

import { cn } from '@workspace/ui/lib/utils'
import { useTranslations } from 'next-intl'
import { useMemo, useState } from 'react'

type DataPoint = { date: string; count: number }

export function EnrollmentChart({ data }: { data: DataPoint[] }) {
  const t = useTranslations('dashboard')
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const { points, areaPath, linePath, maxCount, totalEnrollments } =
    useMemo(() => {
      if (data.length === 0)
        return {
          points: [],
          areaPath: '',
          linePath: '',
          maxCount: 0,
          totalEnrollments: 0,
        }

      const max = Math.max(...data.map((d) => d.count), 1)
      const total = data.reduce((s, d) => s + d.count, 0)
      const w = 100
      const h = 100
      const padTop = 5
      const padBottom = 5
      const usableH = h - padTop - padBottom

      const pts = data.map((d, i) => ({
        x: (i / Math.max(data.length - 1, 1)) * w,
        y: padTop + usableH - (d.count / max) * usableH,
        ...d,
      }))

      // Smooth curve using cardinal spline
      const tension = 0.3
      const lineSegments: string[] = []
      for (let i = 0; i < pts.length; i++) {
        const cur = pts[i]!
        if (i === 0) {
          lineSegments.push(`M ${cur.x},${cur.y}`)
        } else {
          const p0 = pts[Math.max(i - 2, 0)]!
          const p1 = pts[i - 1]!
          const p2 = cur
          const p3 = pts[Math.min(i + 1, pts.length - 1)]!

          const cp1x = p1.x + ((p2.x - p0.x) * tension) / 3
          const cp1y = p1.y + ((p2.y - p0.y) * tension) / 3
          const cp2x = p2.x - ((p3.x - p1.x) * tension) / 3
          const cp2y = p2.y - ((p3.y - p1.y) * tension) / 3

          lineSegments.push(
            `C ${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`,
          )
        }
      }
      const line = lineSegments.join(' ')
      const area = `${line} L ${w},${h} L 0,${h} Z`

      return {
        points: pts,
        areaPath: area,
        linePath: line,
        maxCount: max,
        totalEnrollments: total,
      }
    }, [data])

  if (data.length === 0) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-text-tertiary">
        {t('noData')}
      </div>
    )
  }

  const hovered = hoveredIndex !== null ? points[hoveredIndex] : null
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  }

  return (
    <div className="space-y-3">
      {/* Header stats */}
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold tabular-nums text-foreground">
          {totalEnrollments}
        </span>
        <span className="text-xs text-text-tertiary">
          {t('enrollments').toLowerCase()}
        </span>
      </div>

      {/* Chart */}
      <div
        className="relative h-40"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgb(59,130,246)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="rgb(59,130,246)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill="url(#areaGrad)" />
          <path
            d={linePath}
            fill="none"
            stroke="rgb(59,130,246)"
            strokeWidth="0.8"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Hover zones */}
        <div className="absolute inset-0 flex">
          {points.map((pt, i) => (
            <div
              key={pt.date}
              className="h-full flex-1"
              onMouseEnter={() => setHoveredIndex(i)}
            />
          ))}
        </div>

        {/* Tooltip */}
        {hovered && hoveredIndex !== null && (
          <>
            {/* Vertical line */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 w-px bg-blue-400/40"
              style={{ left: `${(hoveredIndex / Math.max(points.length - 1, 1)) * 100}%` }}
            />
            {/* Dot */}
            <div
              className="pointer-events-none absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-blue-400 bg-background"
              style={{
                left: `${(hoveredIndex / Math.max(points.length - 1, 1)) * 100}%`,
                top: `${hovered.y}%`,
              }}
            />
            {/* Label */}
            <div
              className={cn(
                'pointer-events-none absolute -translate-y-full rounded-md border border-border bg-popover px-2 py-1 shadow-lg',
                hoveredIndex > points.length / 2
                  ? '-translate-x-full'
                  : 'translate-x-0',
              )}
              style={{
                left: `${(hoveredIndex / Math.max(points.length - 1, 1)) * 100}%`,
                top: `${hovered.y - 4}%`,
              }}
            >
              <p className="text-[11px] font-medium text-foreground">
                {formatDate(hovered.date)}
              </p>
              <p className="text-[11px] tabular-nums text-text-tertiary">
                {hovered.count} {t('enrollments').toLowerCase()}
              </p>
            </div>
          </>
        )}
      </div>

      {/* X-axis labels */}
      <div className="flex justify-between text-[10px] text-text-quaternary">
        <span>{formatDate(data[0]!.date)}</span>
        {data.length > 14 && (
          <span>{formatDate(data[Math.floor(data.length / 2)]!.date)}</span>
        )}
        <span>{formatDate(data[data.length - 1]!.date)}</span>
      </div>
    </div>
  )
}
