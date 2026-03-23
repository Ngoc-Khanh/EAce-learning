'use client'

import { cn } from '@workspace/ui/lib/utils'
import { useMemo, useState } from 'react'

interface DonutSegment {
  label: string
  value: number
  color: string
}

export function DonutChart({
  segments,
  total,
  centerLabel,
  centerValue,
}: {
  segments: DonutSegment[]
  total: number
  centerLabel?: string
  centerValue?: string | number
}) {
  const [hovered, setHovered] = useState<number | null>(null)

  const radius = 42
  const strokeWidth = 10
  const circumference = 2 * Math.PI * radius

  const arcs = useMemo(() => {
    if (total === 0) return []
    let cumulative = 0
    return segments.map((seg) => {
      const pct = seg.value / total
      const offset = cumulative
      cumulative += pct
      return { ...seg, pct, offset }
    })
  }, [segments, total])

  return (
    <div className="flex items-center gap-6">
      {/* SVG Donut */}
      <div className="relative shrink-0">
        <svg
          width="120"
          height="120"
          viewBox="0 0 100 100"
          className="-rotate-90"
        >
          {/* Background ring */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-secondary"
          />
          {/* Segments */}
          {arcs.map((arc, i) => {
            const dashLength = arc.pct * circumference
            const gapLength = circumference - dashLength
            const dashOffset = -arc.offset * circumference
            const isHovered = hovered === i

            return (
              <circle
                key={arc.label}
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke={arc.color}
                strokeWidth={isHovered ? strokeWidth + 2 : strokeWidth}
                strokeDasharray={`${dashLength} ${gapLength}`}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                className="transition-all duration-200"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: 'pointer' }}
              />
            )
          })}
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-bold tabular-nums text-foreground">
            {centerValue ?? total}
          </span>
          {centerLabel && (
            <span className="text-[10px] text-text-tertiary">
              {centerLabel}
            </span>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="flex-1 space-y-2">
        {arcs.map((arc, i) => {
          const pct = Math.round(arc.pct * 100)
          const isHovered = hovered === i
          return (
            <div
              key={arc.label}
              className={cn(
                'flex items-center justify-between rounded-lg px-2 py-1.5 transition-colors',
                isHovered && 'bg-accent',
              )}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="flex items-center gap-2">
                <span
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: arc.color }}
                />
                <span className="text-sm text-muted-foreground">
                  {arc.label}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-medium tabular-nums text-foreground">
                  {arc.value}
                </span>
                <span className="text-[11px] tabular-nums text-text-quaternary">
                  {pct}%
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
