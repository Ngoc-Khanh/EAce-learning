import { COURSES_ROUTE } from '@/src/lib/consts/routes'
import { cn } from '@workspace/ui/lib/utils'
import { BookOpen, Home } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Link } from '@/src/lib/i18n/routing'

export default function NotFound() {
  const t = useTranslations('common.notFound')

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4">
      {/* Background grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />

      {/* Radial glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[128px]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* 404 number */}
        <div className="relative mb-6">
          <span className="text-[160px] leading-none font-black tracking-tighter text-foreground/[0.03] sm:text-[200px]">
            404
          </span>
        </div>

        {/* Text */}
        <h1 className="mb-3 text-2xl font-bold text-foreground sm:text-3xl">
          {t('title')}
        </h1>
        <p className="mb-8 max-w-md text-sm leading-relaxed text-muted-foreground">
          {t('description')}
        </p>

        {/* Action buttons */}
        <div className="flex gap-3">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-medium text-muted-foreground transition-colors hover:border-border-hover hover:text-foreground"
          >
            <Home className="size-4" />
            {t('backHome')}
          </Link>
          <Link
            href={COURSES_ROUTE}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <BookOpen className="size-4" />
            {t('exploreCourses')}
          </Link>
        </div>
      </div>

      {/* Bottom line decoration */}
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Floating particles */}
      {[
        'top-[15%] left-[10%]',
        'top-[25%] right-[15%]',
        'bottom-[20%] left-[20%]',
        'bottom-[30%] right-[10%]',
        'top-[40%] left-[5%]',
        'top-[60%] right-[8%]',
      ].map((pos, i) => (
        <div
          key={i}
          className={cn(
            'pointer-events-none absolute size-1 rounded-full bg-primary/20',
            pos
          )}
          style={{
            animation: `notfound-pulse ${2 + i * 0.5}s ease-in-out infinite`,
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}

      <style>{`
        @keyframes notfound-pulse {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.5); }
        }
      `}</style>
    </div>
  )
}
