'use client'

import { cn } from '@workspace/ui/lib/utils'
import {
  BookOpen,
  Clock,
  CreditCard,
  GraduationCap,
  HelpCircle,
  type LucideIcon,
  MonitorPlay,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { useTranslations } from 'next-intl'

export function FAQ() {
  const t = useTranslations('home.faq')

  const faqs: { question: string; answer: string; Icon: LucideIcon }[] = [
    { question: t('q1'), answer: t('a1'), Icon: BookOpen },
    { question: t('q2'), answer: t('a2'), Icon: Clock },
    { question: t('q3'), answer: t('a3'), Icon: HelpCircle },
    { question: t('q4'), answer: t('a4'), Icon: GraduationCap },
    { question: t('q5'), answer: t('a5'), Icon: CreditCard },
    { question: t('q6'), answer: t('a6'), Icon: MonitorPlay },
    { question: t('q7'), answer: t('a7'), Icon: ShieldCheck },
    { question: t('q8'), answer: t('a8'), Icon: Users },
  ]

  return (
    <div id="faq" className="bg-muted">
      <div className="mx-auto max-w-(--breakpoint-xl) px-6 py-24 text-center">
        <h2 className="mx-auto mt-5 max-w-4xl text-4xl leading-[1.1] font-semibold tracking-tighter text-balance sm:text-5xl">
          {t('sectionLabel')}
        </h2>
        <p className="mt-5 text-lg text-muted-foreground">
          {t('description')}
        </p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2">
          {faqs.map(({ question, answer, Icon }, index) => (
            <div
              key={index}
              className={cn(
                'relative -ms-px -mt-px overflow-hidden border bg-card p-6 text-start',
                'first:rounded-t-lg last:rounded-b-lg md:first:rounded-tr-none md:last:rounded-bl-none md:nth-[2]:rounded-tr-lg md:nth-last-[2]:rounded-bl-lg'
              )}
            >
              <div
                className="absolute inset-0 z-0 -ms-px -mt-0.5"
                style={{
                  backgroundImage: `
        linear-gradient(to right, oklch(from var(--card-foreground) l c h / 0.07) 1px, transparent 1px),
        linear-gradient(to bottom, oklch(from var(--card-foreground) l c h / 0.07) 1px, transparent 1px)
      `,
                  backgroundSize: '20px 20px',
                  backgroundPosition: '0 0, 0 0',
                  maskImage: `
          repeating-linear-gradient(to right, black 0px, black 3px, transparent 3px, transparent 8px),
          repeating-linear-gradient(to bottom, black 0px, black 3px, transparent 3px, transparent 8px),
          radial-gradient(ellipse 80% 80% at 100% 0%, #000 50%, transparent 90%)
      `,
                  WebkitMaskImage: `
          repeating-linear-gradient(to right, black 0px, black 3px, transparent 3px, transparent 8px),
          repeating-linear-gradient(to bottom, black 0px, black 3px, transparent 3px, transparent 8px),
          radial-gradient(ellipse 80% 80% at 100% 0%, #000 50%, transparent 90%)
      `,
                  maskComposite: 'intersect',
                  WebkitMaskComposite: 'source-in',
                }}
              />

              <div className="isolate">
                <div className="flex items-center gap-2 text-lg font-medium">
                  <Icon className="mr-2.5 size-5 shrink-0 text-primary" />
                  {question}
                </div>
                <div className="mt-2 pl-10 text-start text-base text-foreground/80">
                  {answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
