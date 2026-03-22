'use client'

import { FileInput, FilePlus, FilePlus2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import CreateCourseDialog from './create-course-dialog'

type NewCourseCardProps = {
  onSuccess?: () => void
}

const NewCourseCard = ({ onSuccess }: NewCourseCardProps) => {
  const t = useTranslations('courses')
  const [showCreateDialog, setShowCreateDialog] = useState(false)

  return (
    <>
      <div className="border-border bg-card hover:border-border-hover hover:bg-popover relative z-10 col-span-1 inline-flex h-40 flex-col rounded-xl border border-dashed transition-all duration-300">
        <div className="grow p-3">
          <div className="text-text-quaternary px-4 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-wider">
            {t('createCourse')}
          </div>
          <button
            type="button"
            onClick={() => setShowCreateDialog(true)}
            className="text-muted-foreground hover:bg-accent hover:text-foreground mb-0.5 flex w-full items-center rounded-lg px-4 py-1.5 text-[13px] font-medium transition-colors duration-150"
          >
            <FilePlus className="mr-2.5 size-4 shrink-0 opacity-70" />
            {t('createNew')}
          </button>
          <button
            type="button"
            className="text-muted-foreground hover:bg-accent hover:text-foreground mb-0.5 flex w-full items-center rounded-lg px-4 py-1.5 text-[13px] font-medium transition-colors duration-150"
          >
            <FilePlus2 className="mr-2.5 size-4 shrink-0 opacity-70" />
            {t('fromTemplate')}
          </button>
          <button
            type="button"
            className="text-muted-foreground hover:bg-accent hover:text-foreground flex w-full items-center rounded-lg px-4 py-1.5 text-[13px] font-medium transition-colors duration-150"
          >
            <FileInput className="mr-2.5 size-4 shrink-0 opacity-70" />
            {t('importFile')}
          </button>
        </div>
      </div>

      <CreateCourseDialog
        open={showCreateDialog}
        onClose={() => setShowCreateDialog(false)}
        onSuccess={onSuccess}
      />
    </>
  )
}

export default NewCourseCard
