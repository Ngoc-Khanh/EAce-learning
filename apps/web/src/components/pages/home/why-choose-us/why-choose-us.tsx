'use client'

import { LogoCloud } from '@/src/components/shared/logo-cloud'
import { Button } from '@workspace/ui/components/button'
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  GraduationCapIcon,
  TrendingUpIcon,
} from 'lucide-react'
import { useTranslations } from 'next-intl'

export function WhyChooseUs() {
  const t = useTranslations('home.whyChooseUs')

  const plusPoints = [
    {
      icon: BookOpenIcon,
      title: t('qualityContent'),
      description: t('qualityContentDesc'),
    },
    {
      icon: TrendingUpIcon,
      title: t('trackProgress'),
      description: t('trackProgressDesc'),
    },
    {
      icon: GraduationCapIcon,
      title: t('certificate'),
      description: t('certificateDesc'),
    },
  ]

  return (
    <div
      id="why-choose-us"
      className="mx-auto max-w-(--breakpoint-xl) px-6 py-24 text-center"
    >
      <strong className="font-semibold text-muted-foreground">
        {t('sectionLabel')}
      </strong>
      <h2 className="mx-auto mt-5 max-w-4xl text-4xl leading-[1.1] font-semibold tracking-tighter text-balance sm:text-5xl">
        {t('title')}
      </h2>
      <p className="mt-5 text-lg text-muted-foreground">{t('description')}</p>

      <div className="mt-12 flex flex-wrap justify-center gap-4">
        {plusPoints.map((plusPoint) => (
          <div
            key={plusPoint.title}
            className="relative flex w-full flex-col items-center gap-2 overflow-hidden rounded-lg border bg-linear-to-b from-primary/3 px-6 py-10 sm:max-w-xs"
          >
            <BackgroundPattern />

            <plusPoint.icon className="size-14 stroke-[1.5px] text-primary" />
            <h3 className="mt-6 text-xl font-semibold">{plusPoint.title}</h3>
            <p className="text-balance text-muted-foreground">
              {plusPoint.description}
            </p>
            <Button size="lg" className="mt-6 rounded-full px-8">
              {t('learnMore')} <ArrowUpRightIcon className="size-4" />
            </Button>
          </div>
        ))}
      </div>

      <div className="mt-32 space-y-12">
        <p className="text-3xl font-medium tracking-tight">{t('trustedBy')}</p>
        <LogoCloud />
      </div>
    </div>
  )
}

function BackgroundPattern() {
  return (
    <div
      className="absolute inset-0 -top-px -left-px -z-1"
      style={{
        backgroundImage: `
        linear-gradient(to right, var(--border) 1px, transparent 1px),
        linear-gradient(to bottom, var(--border) 1px, transparent 1px)
      `,
        backgroundSize: '20px 20px',
        backgroundPosition: '0 0, 0 0',
        maskImage: `
        repeating-linear-gradient(to right, black 0px, black 3px, transparent 3px, transparent 8px),
        repeating-linear-gradient(to bottom, black 0px, black 3px, transparent 3px, transparent 8px),
        radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)
      `,
        WebkitMaskImage: `
        repeating-linear-gradient(to right, black 0px, black 3px, transparent 3px, transparent 8px),
        repeating-linear-gradient(to bottom, black 0px, black 3px, transparent 3px, transparent 8px),
        radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)
      `,
        maskComposite: 'intersect',
        WebkitMaskComposite: 'source-in',
      }}
    />
  )
}
