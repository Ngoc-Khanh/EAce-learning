'use client'

import { BookOpen } from 'lucide-react'
import { memo } from 'react'

const SkeletonCards = memo(() => {
  return (
    <>
      {Array.from({ length: 36 }).map((_, i) => (
        <div
          key={i}
          className="inline-flex h-40 animate-pulse rounded-xl bg-[#212124]"
          style={{ animationDelay: `${i * 50}ms`, animationDuration: '2s' }}
        />
      ))}
    </>
  )
})

const Empty = () => {
  return (
    <>
      <SkeletonCards />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-linear-to-t from-[#1D1D20] via-[#1D1D20]/90 to-transparent">
        <div className="flex size-12 items-center justify-center rounded-2xl bg-[#2A2A2E]">
          <BookOpen className="size-6 text-[#5A5A63]" />
        </div>
        <span className="text-sm font-medium text-[#5A5A63]">
          Không tìm thấy khoá học nào
        </span>
      </div>
    </>
  )
}

export default memo(Empty)
