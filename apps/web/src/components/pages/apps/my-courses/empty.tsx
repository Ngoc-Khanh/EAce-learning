'use client'

import { BookOpen } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { memo } from 'react'

const SkeletonCards = memo(() => {
  return (
    <>
      {Array.from({ length: 36 }).map((_, i) => (
        <div key={i} className="bg-card inline-flex h-40 rounded-xl" />
      ))}
    </>
  )
})

const Empty = () => {
  const t = useTranslations('courses')

  return (
    <>
      <SkeletonCards />
      <div className="from-background via-background/90 absolute inset-0 flex flex-col items-center justify-center gap-3 bg-linear-to-t to-transparent">
        <div className="bg-secondary flex size-12 items-center justify-center rounded-2xl">
          <BookOpen className="text-text-quaternary size-6" />
        </div>
        <span className="text-text-quaternary text-sm font-medium">
          {t('noCoursesFound')}
        </span>
      </div>
    </>
  )
}

export default memo(Empty)
