import { getServerAuth } from '@/src/lib/auth/session'
import { LOGIN_ROUTE } from '@/src/lib/consts/routes'
import { api } from '@/src/lib/services/api'
import { redirect } from 'next/navigation'
import { CertificatesClient } from './_components/certificates-client'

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

export default async function CertificatesPage() {
  const auth = await getServerAuth()
  if (!auth) redirect(LOGIN_ROUTE)

  const res = await api.get<{ certificates: Certificate[] }>(
    '/eace-learning/certificates/me',
    { token: auth.token },
  )

  const certificates = res.success ? res.data?.certificates ?? [] : []

  return <CertificatesClient certificates={certificates} />
}
