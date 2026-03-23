'use client'

import { Badge } from '@workspace/ui/components/badge'
import { Button } from '@workspace/ui/components/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@workspace/ui/components/card'
import { Input } from '@workspace/ui/components/input'
import { Award, CheckCircle2, XCircle } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { api } from '@/src/lib/services/api'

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
        `/eace-learning/certificates/verify/${code.trim()}`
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
    <div className="mx-auto max-w-xl px-4 py-16">
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10">
            <Award className="size-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">{t('verifyTitle')}</CardTitle>
          <CardDescription>{t('verifyDesc')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleVerify} className="flex gap-2">
            <Input
              placeholder={t('placeholder')}
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              className="font-mono"
            />
            <Button type="submit" disabled={isLoading || !code.trim()}>
              {isLoading ? t('verifying') : t('verifyBtn')}
            </Button>
          </form>

          {result && (
            <div className="space-y-4">
              {result.valid && result.certificate ? (
                <div className="rounded-lg border border-green-200 bg-green-50 p-6 dark:border-green-800 dark:bg-green-950">
                  <div className="mb-4 flex items-center gap-2 text-green-700 dark:text-green-300">
                    <CheckCircle2 className="size-5" />
                    <span className="font-semibold">{t('valid')}</span>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {t('student')}
                      </span>
                      <span className="font-medium">
                        {result.certificate.student.firstName}{' '}
                        {result.certificate.student.lastName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {t('course')}
                      </span>
                      <span className="font-medium">
                        {result.certificate.course.title}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {t('issuedAt')}
                      </span>
                      <span>
                        {new Date(
                          result.certificate.issuedAt
                        ).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t('code')}</span>
                      <Badge variant="outline" className="font-mono">
                        {result.certificate.code}
                      </Badge>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-lg border border-red-200 bg-red-50 p-6 dark:border-red-800 dark:bg-red-950">
                  <div className="flex items-center gap-2 text-red-700 dark:text-red-300">
                    <XCircle className="size-5" />
                    <span className="font-semibold">{t('invalid')}</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
