'use client'

import { CERTIFICATES_ROUTE } from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n'
import { api } from '@/src/lib/services/api'
import { Button } from '@workspace/ui/components/button'
import { Input } from '@workspace/ui/components/input'
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  ShieldCheck,
  User,
  XCircle,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'

interface VerifyResult {
  valid: boolean
  certificate: {
    code: string
    issuedAt: string
    student: { firstName: string; lastName: string }
    course: { title: string; slug: string }
  } | null
}

export default function VerifyCertificatePage() {
  const t = useTranslations('certificate')
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const [code, setCode] = useState('')
  const [result, setResult] = useState<VerifyResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [pdfUrl, setPdfUrl] = useState<string | null>(null)

  const apiPrefix = useMemo(
    () => process.env.NEXT_PUBLIC_API_PREFIX ?? '',
    [],
  )

  const handleVerify = useCallback(
    async (verifyCode: string) => {
      if (!verifyCode.trim()) return
      setIsLoading(true)
      setResult(null)
      setPdfUrl(null)
      try {
        const res = await api.get<VerifyResult>(
          `/eace-learning/certificates/verify/${verifyCode.trim()}`,
        )
        if (res.success && res.data) {
          setResult(res.data)
          if (res.data.valid && res.data.certificate) {
            setPdfUrl(
              `${apiPrefix}/eace-learning/certificates/${res.data.certificate.code}/pdf?inline=true`,
            )
          }
        } else {
          setResult({ valid: false, certificate: null })
        }
      } catch {
        setResult({ valid: false, certificate: null })
      } finally {
        setIsLoading(false)
      }
    },
    [apiPrefix],
  )

  // Auto-verify from URL query param
  useEffect(() => {
    const queryCode = searchParams.get('code')
    if (queryCode) {
      setCode(queryCode.toUpperCase())
      handleVerify(queryCode)
    }
  }, [searchParams, handleVerify])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!code.trim()) return
    // Update URL with ?code= so it's shareable
    router.replace(`${pathname}?code=${code.trim()}`, { scroll: false })
    handleVerify(code)
  }

  const handleCopyCode = (certCode: string) => {
    navigator.clipboard.writeText(certCode)
    toast.success(t('codeCopied'))
  }

  const handleDownload = async (certCode: string) => {
    const res = await fetch(
      `${apiPrefix}/eace-learning/certificates/${certCode}/pdf`,
    )
    if (!res.ok) return
    const blob = await res.blob()
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `certificate-${certCode}.pdf`
    a.click()
    URL.revokeObjectURL(url)
  }

  const cert = result?.certificate

  return (
    <div className="flex h-0 shrink-0 grow flex-col overflow-hidden bg-background">
      <div className="flex h-full">
        {/* ── Left column: Verify form + Result ────────── */}
        <div className="w-105 shrink-0 overflow-y-auto border-r border-border px-6 py-6">
          {/* Back */}
          <Link
            href={CERTIFICATES_ROUTE}
            className="mb-5 inline-flex items-center gap-1.5 text-xs font-medium text-text-tertiary transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            {t('title')}
          </Link>
            {/* Header */}
            <div className="mb-8">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
                  <ShieldCheck className="size-5 text-primary" />
                </div>
                <div>
                  <h1 className="text-lg font-bold tracking-tight text-foreground">
                    {t('verifyTitle')}
                  </h1>
                  <p className="text-xs text-text-tertiary">
                    {t('verifyDesc')}
                  </p>
                </div>
              </div>
            </div>

            {/* Search form */}
            <form onSubmit={handleSubmit} className="mb-6">
              <div className="relative">
                <ShieldCheck className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-text-quaternary" />
                <Input
                  placeholder={t('placeholder')}
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  className="h-11 rounded-xl border-border bg-card pl-10 pr-24 font-mono text-sm tracking-widest"
                />
                <button
                  type="submit"
                  disabled={isLoading || !code.trim()}
                  className="absolute top-1/2 right-1.5 flex h-8 -translate-y-1/2 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-medium text-primary-foreground transition-all hover:bg-primary/90 disabled:opacity-40"
                >
                  {isLoading ? (
                    <Loader2 className="size-3.5 animate-spin" />
                  ) : (
                    t('verifyBtn')
                  )}
                </button>
              </div>
            </form>

            {/* Result */}
            {result && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                {result.valid && cert ? (
                  <div className="overflow-hidden rounded-2xl border border-emerald-500/20">
                    {/* Valid badge */}
                    <div className="flex items-center gap-2.5 bg-emerald-500/10 px-5 py-3">
                      <CheckCircle2 className="size-4 text-emerald-500" />
                      <span className="text-sm font-semibold text-emerald-500">
                        {t('valid')}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="space-y-0 divide-y divide-border bg-card">
                      {/* Student */}
                      <div className="flex items-center gap-3 px-5 py-3.5">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <User className="size-3.5 text-primary" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] font-medium uppercase tracking-wider text-text-quaternary">
                            {t('student')}
                          </p>
                          <p className="truncate text-sm font-semibold text-foreground">
                            {cert.student.firstName} {cert.student.lastName}
                          </p>
                        </div>
                      </div>

                      {/* Course */}
                      <div className="flex items-center gap-3 px-5 py-3.5">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10">
                          <BookOpen className="size-3.5 text-blue-500" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] font-medium uppercase tracking-wider text-text-quaternary">
                            {t('course')}
                          </p>
                          <p className="truncate text-sm font-semibold text-foreground">
                            {cert.course.title}
                          </p>
                        </div>
                      </div>

                      {/* Date */}
                      <div className="flex items-center gap-3 px-5 py-3.5">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/10">
                          <Calendar className="size-3.5 text-amber-500" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] font-medium uppercase tracking-wider text-text-quaternary">
                            {t('issuedAt')}
                          </p>
                          <p className="text-sm font-semibold text-foreground">
                            {new Date(cert.issuedAt).toLocaleDateString(
                              'vi-VN',
                              {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                              },
                            )}
                          </p>
                        </div>
                      </div>

                      {/* Code + actions */}
                      <div className="flex items-center justify-between gap-3 px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/10">
                            <Award className="size-3.5 text-violet-500" />
                          </div>
                          <div>
                            <p className="text-[10px] font-medium uppercase tracking-wider text-text-quaternary">
                              {t('code')}
                            </p>
                            <p className="font-mono text-sm font-bold tracking-wider text-foreground">
                              {cert.code}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="size-8 p-0 text-text-tertiary hover:text-foreground"
                            onClick={() => handleCopyCode(cert.code)}
                            title="Copy"
                          >
                            <Copy className="size-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="size-8 p-0 text-text-tertiary hover:text-foreground"
                            onClick={() => handleDownload(cert.code)}
                            title={t('download')}
                          >
                            <Download className="size-3.5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Invalid */
                  <div className="overflow-hidden rounded-2xl border border-rose-500/20">
                    <div className="flex items-center gap-2.5 bg-rose-500/10 px-5 py-3">
                      <XCircle className="size-4 text-rose-500" />
                      <span className="text-sm font-semibold text-rose-500">
                        {t('invalid')}
                      </span>
                    </div>
                    <div className="bg-card px-5 py-4">
                      <p className="text-sm text-text-tertiary">
                        {t('verifyDesc')}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

        {/* ── Right column: PDF Preview ────────────────── */}
        <div className="hidden flex-1 flex-col lg:flex">
          {/* Preview header */}
          <div className="flex items-center justify-between border-b border-border px-4 py-2">
            <div className="flex items-center gap-2 text-xs text-text-tertiary">
              <FileText className="size-3.5" />
              <span className="font-medium">PDF Preview</span>
            </div>
            {pdfUrl && cert && (
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  className="size-7 p-0 text-text-tertiary hover:text-foreground"
                  onClick={() => window.open(pdfUrl, '_blank')}
                >
                  <ExternalLink className="size-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="size-7 p-0 text-text-tertiary hover:text-foreground"
                  onClick={() => handleDownload(cert.code)}
                >
                  <Download className="size-3.5" />
                </Button>
              </div>
            )}
          </div>

          {/* Preview content — fills remaining height */}
          <div className="relative flex-1 bg-zinc-100 dark:bg-zinc-900">
            {pdfUrl ? (
              <iframe
                src={pdfUrl}
                className="absolute inset-0 size-full border-0"
                title="Certificate PDF Preview"
              />
            ) : (
              <div className="flex size-full flex-col items-center justify-center gap-3 text-text-quaternary">
                <div className="flex size-16 items-center justify-center rounded-2xl border border-dashed border-border">
                  <FileText className="size-7 text-text-quaternary" />
                </div>
                <p className="text-xs">{t('verifyDesc')}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
