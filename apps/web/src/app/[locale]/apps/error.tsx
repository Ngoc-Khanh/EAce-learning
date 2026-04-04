'use client'

import { Button } from '@workspace/ui/components/button'
import { AlertTriangle, RefreshCw } from 'lucide-react'
import { useTranslations } from 'next-intl'

export default function AppsError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const t = useTranslations('common.error')

  return (
    <div className="flex h-0 grow flex-col items-center justify-center gap-4 bg-background text-center">
      <AlertTriangle className="size-10 text-destructive" />
      <h2 className="text-xl font-semibold">{t('title')}</h2>
      <p className="max-w-sm text-sm text-muted-foreground">
        {t('description')}
      </p>
      <Button variant="outline" onClick={reset}>
        <RefreshCw className="mr-2 size-4" />
        {t('tryAgain')}
      </Button>
    </div>
  )
}
