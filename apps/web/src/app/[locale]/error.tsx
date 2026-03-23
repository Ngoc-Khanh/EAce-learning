'use client'

import { Button } from '@workspace/ui/components/button'
import { AlertTriangle } from 'lucide-react'
import { useTranslations } from 'next-intl'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const t = useTranslations('common.error')

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <AlertTriangle className="size-12 text-destructive" />
      <h2 className="text-2xl font-bold">{t('title')}</h2>
      <p className="max-w-md text-muted-foreground">{t('description')}</p>
      <Button onClick={reset}>{t('tryAgain')}</Button>
    </div>
  )
}
