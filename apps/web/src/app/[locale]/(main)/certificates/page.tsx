'use client'

import { Badge } from '@workspace/ui/components/badge'
import { Button } from '@workspace/ui/components/button'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@workspace/ui/components/card'
import { Award, Download } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
  COURSES_ROUTE,
  LOGIN_ROUTE,
  VERIFY_CERTIFICATE_ROUTE,
} from 'src/lib/consts/routes'
import { Link } from 'src/lib/i18n'
import { api } from 'src/lib/services/api'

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

export default function CertificatesPage() {
  const t = useTranslations('certificate')
  const { data: session, status } = useSession()
  const router = useRouter()
  const token = (session?.user as any)?.accessToken

  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push(LOGIN_ROUTE)
      return
    }
    if (!token) return

    const fetchCertificates = async () => {
      setIsLoading(true)
      try {
        const res = await api.get<{ certificates: Certificate[] }>(
          '/eace-learning/certificates/me',
          { token }
        )
        if (res.success && res.data) setCertificates(res.data.certificates)
      } finally {
        setIsLoading(false)
      }
    }
    fetchCertificates()
  }, [token, status])

  if (isLoading)
    return <p className="p-8 text-muted-foreground">{t('title')}...</p>

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">{t('title')}</h1>
        <Button asChild variant="outline" size="sm">
          <Link href={VERIFY_CERTIFICATE_ROUTE}>{t('verify')}</Link>
        </Button>
      </div>

      {certificates.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {certificates.map((cert) => (
            <Card key={cert.globalId} className="overflow-hidden">
              <div className="flex h-24 items-center justify-center bg-gradient-to-r from-primary/20 to-primary/5">
                <Award className="size-12 text-primary" />
              </div>
              <CardHeader className="text-center">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  Certificate of Completion
                </p>
                <CardTitle className="text-lg">{cert.course.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-center text-sm">
                <div className="flex items-center justify-center gap-2">
                  <span className="text-muted-foreground">{t('code')}:</span>
                  <Badge variant="outline" className="font-mono">
                    {cert.code}
                  </Badge>
                </div>
                <p className="text-muted-foreground">
                  {t('issuedAt')}:{' '}
                  {new Date(cert.issuedAt).toLocaleDateString()}
                </p>
              </CardContent>
              <CardFooter className="justify-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const content = [
                      '═══════════════════════════════════════════',
                      '          CERTIFICATE OF COMPLETION        ',
                      '═══════════════════════════════════════════',
                      '',
                      `  Course: ${cert.course.title}`,
                      `  Issued: ${new Date(cert.issuedAt).toLocaleDateString()}`,
                      `  Code:   ${cert.code}`,
                      '',
                      '  Verify at: /certificates/verify',
                      '',
                      '═══════════════════════════════════════════',
                      '              EAce Learning                ',
                      '═══════════════════════════════════════════',
                    ].join('\n')
                    const blob = new Blob([content], { type: 'text/plain' })
                    const url = URL.createObjectURL(blob)
                    const a = document.createElement('a')
                    a.href = url
                    a.download = `certificate-${cert.code}.txt`
                    a.click()
                    URL.revokeObjectURL(url)
                  }}
                >
                  <Download className="mr-2 size-4" />
                  {t('download')}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 py-16">
          <Award className="size-16 text-muted-foreground" />
          <p className="text-muted-foreground">{t('noCertificates')}</p>
          <Button asChild>
            <Link href={COURSES_ROUTE}>{t('noCertificates')}</Link>
          </Button>
        </div>
      )}
    </div>
  )
}
