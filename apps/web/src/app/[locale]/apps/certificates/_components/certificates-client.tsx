'use client'

import {
  COURSES_ROUTE,
  VERIFY_CERTIFICATE_ROUTE,
} from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n'
import { cn } from '@workspace/ui/lib/utils'
import {
  Award,
  BookOpen,
  Calendar,
  Copy,
  Download,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import { toast } from 'sonner'

interface Certificate {
  globalId: string
  code: string
  issuedAt: string
  course: {
    globalId: string
    title: string
    slug: string
  }
}

export function CertificatesClient({
  certificates,
}: {
  certificates: Certificate[]
}) {
  const t = useTranslations('certificate')

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code)
    toast.success(t('codeCopied', { defaultValue: 'Code copied' }))
  }

  const handleDownload = (cert: Certificate) => {
    const content = [
      '',
      '    ╔═══════════════════════════════════════════════╗',
      '    ║                                               ║',
      '    ║         CERTIFICATE OF COMPLETION              ║',
      '    ║                                               ║',
      '    ╠═══════════════════════════════════════════════╣',
      '    ║                                               ║',
      `    ║  Course:  ${cert.course.title.padEnd(37)}║`,
      `    ║  Issued:  ${new Date(cert.issuedAt).toLocaleDateString().padEnd(37)}║`,
      `    ║  Code:    ${cert.code.padEnd(37)}║`,
      '    ║                                               ║',
      '    ║  Verify:  eace-learning.com/certificates/verify║',
      '    ║                                               ║',
      '    ╠═══════════════════════════════════════════════╣',
      '    ║                                               ║',
      '    ║              EAce Learning Platform            ║',
      '    ║                                               ║',
      '    ╚═══════════════════════════════════════════════╝',
      '',
    ].join('\n')
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `certificate-${cert.code}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex h-0 shrink-0 grow flex-col overflow-y-auto bg-background">
      <div className="px-12 py-6">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">{t('title')}</h1>
            <p className="mt-0.5 text-xs text-text-tertiary">
              {certificates.length > 0
                ? `${certificates.length} ${t('title').toLowerCase()}`
                : t('noCertificates')}
            </p>
          </div>
          <Link
            href={VERIFY_CERTIFICATE_ROUTE}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-border-hover hover:text-foreground"
          >
            <ShieldCheck className="size-3.5" />
            {t('verify')}
          </Link>
        </div>

        {certificates.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {certificates.map((cert) => (
              <div
                key={cert.globalId}
                className="group relative overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-border-hover"
              >
                {/* Decorative header */}
                <div className="relative h-28 overflow-hidden">
                  {/* Background pattern */}
                  <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-primary/5 to-transparent" />
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[20px_20px]" />

                  {/* Award icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 backdrop-blur-sm">
                      <Award className="size-7 text-primary" />
                    </div>
                  </div>

                  {/* Corner decoration */}
                  <div className="absolute -top-6 -right-6 size-24 rounded-full bg-primary/5" />
                  <div className="absolute -bottom-4 -left-4 size-16 rounded-full bg-primary/5" />
                </div>

                {/* Content */}
                <div className="p-4">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-text-quaternary">
                    {t('certificateOf', {
                      defaultValue: 'Certificate of Completion',
                    })}
                  </p>
                  <h3 className="mb-3 truncate text-sm font-bold text-foreground">
                    {cert.course.title}
                  </h3>

                  {/* Code + date */}
                  <div className="mb-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(cert.code)}
                      className="flex items-center gap-1.5 rounded-md bg-secondary px-2 py-1 font-mono text-[11px] font-medium text-foreground transition-colors hover:bg-accent"
                    >
                      {cert.code}
                      <Copy className="size-3 text-text-quaternary" />
                    </button>
                    <span className="flex items-center gap-1 text-[11px] text-text-quaternary">
                      <Calendar className="size-3" />
                      {new Date(cert.issuedAt).toLocaleDateString()}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleDownload(cert)}
                      className="flex h-7 flex-1 items-center justify-center gap-1.5 rounded-lg border border-border text-[11px] font-medium text-muted-foreground transition-colors hover:border-border-hover hover:text-foreground"
                    >
                      <Download className="size-3" />
                      {t('download')}
                    </button>
                    <Link
                      href={`/apps/courses/${cert.course.slug}`}
                      className="flex h-7 items-center gap-1.5 rounded-lg border border-border px-2.5 text-[11px] font-medium text-muted-foreground transition-colors hover:border-border-hover hover:text-foreground"
                    >
                      <ExternalLink className="size-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border py-20">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-secondary">
              <Award className="size-8 text-text-quaternary" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-foreground">
                {t('noCertificates')}
              </p>
              <p className="mt-1 text-xs text-text-tertiary">
                {t('noCertificatesDesc', {
                  defaultValue:
                    'Complete a course to earn your first certificate',
                })}
              </p>
            </div>
            <Link
              href={COURSES_ROUTE}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <BookOpen className="size-3.5" />
              {t('browseCourses', { defaultValue: 'Browse courses' })}
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
