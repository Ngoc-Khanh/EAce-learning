'use client'

import { CERTIFICATES_ROUTE } from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n'
import { api } from '@/src/lib/services/api'
import { Input } from '@workspace/ui/components/input'
import { cn } from '@workspace/ui/lib/utils'
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Loader2,
  Search,
  User,
  XCircle,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useState } from 'react'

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
  const [code, setCode] = useState('')
  const [result, setResult] = useState<VerifyResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!code.trim()) return
    setIsLoading(true)
    setResult(null)
    try {
      const res = await api.get<VerifyResult>(
        `/eace-learning/certificates/verify/${code.trim()}`,
      )
      if (res.success && res.data) {
        setResult(res.data)
      } else {
        setResult({ valid: false, certificate: null })
      }
    } catch {
      setResult({ valid: false, certificate: null })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex h-0 shrink-0 grow flex-col overflow-y-auto bg-background">
      <div className="mx-auto w-full max-w-lg px-6 py-10">
        {/* Back */}
        <Link
          href={CERTIFICATES_ROUTE}
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-text-tertiary transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          {t('title')}
        </Link>

        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10">
            <Award className="size-7 text-primary" />
          </div>
          <h1 className="text-xl font-bold text-foreground">
            {t('verifyTitle')}
          </h1>
          <p className="mt-1 text-sm text-text-tertiary">{t('verifyDesc')}</p>
        </div>

        {/* Search form */}
        <form onSubmit={handleVerify} className="mb-6">
          <div className="relative">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-tertiary" />
            <Input
              placeholder={t('placeholder')}
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              className="h-11 pl-9 pr-24 font-mono text-sm tracking-wider"
            />
            <button
              type="submit"
              disabled={isLoading || !code.trim()}
              className="absolute top-1/2 right-1.5 h-8 -translate-y-1/2 rounded-md bg-primary px-4 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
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
            {result.valid && result.certificate ? (
              <div className="overflow-hidden rounded-xl border border-emerald-500/20 bg-emerald-500/5">
                {/* Valid header */}
                <div className="flex items-center gap-2 border-b border-emerald-500/10 px-5 py-3">
                  <CheckCircle2 className="size-4 text-emerald-400" />
                  <span className="text-sm font-semibold text-emerald-400">
                    {t('valid')}
                  </span>
                </div>

                {/* Certificate details */}
                <div className="space-y-3 p-5">
                  <div className="flex items-start gap-3">
                    <User className="mt-0.5 size-4 shrink-0 text-text-quaternary" />
                    <div>
                      <p className="text-[11px] text-text-quaternary">
                        {t('student')}
                      </p>
                      <p className="text-sm font-medium text-foreground">
                        {result.certificate.student.firstName}{' '}
                        {result.certificate.student.lastName}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <BookOpen className="mt-0.5 size-4 shrink-0 text-text-quaternary" />
                    <div>
                      <p className="text-[11px] text-text-quaternary">
                        {t('course')}
                      </p>
                      <p className="text-sm font-medium text-foreground">
                        {result.certificate.course.title}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 size-4 shrink-0 text-text-quaternary" />
                    <div>
                      <p className="text-[11px] text-text-quaternary">
                        {t('issuedAt')}
                      </p>
                      <p className="text-sm font-medium text-foreground">
                        {new Date(
                          result.certificate.issuedAt,
                        ).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Award className="mt-0.5 size-4 shrink-0 text-text-quaternary" />
                    <div>
                      <p className="text-[11px] text-text-quaternary">
                        {t('code')}
                      </p>
                      <p className="font-mono text-sm font-medium tracking-wider text-foreground">
                        {result.certificate.code}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-rose-500/20 bg-rose-500/5">
                <div className="flex items-center gap-2 px-5 py-4">
                  <XCircle className="size-4 text-rose-400" />
                  <span className="text-sm font-semibold text-rose-400">
                    {t('invalid')}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
