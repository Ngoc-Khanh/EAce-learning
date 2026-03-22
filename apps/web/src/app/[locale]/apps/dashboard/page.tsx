'use client'

import { Button } from '@workspace/ui/components/button'
import { Plus } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
  DASHBOARD_CREATE_CATEGORY_ROUTE,
  DASHBOARD_CREATE_COURSE_ROUTE,
  LOGIN_ROUTE,
} from 'src/lib/consts/routes'
import { Link } from 'src/lib/i18n'
import { api } from 'src/lib/services/api'
import { DashboardContent } from './_components/dashboard-content'

export default function DashboardPage() {
  const t = useTranslations('dashboard')
  const { data: session, status } = useSession()
  const router = useRouter()
  const token = (session?.user as any)?.accessToken
  const role = ((session?.user as any)?.role as string)?.toLowerCase()

  const [adminData, setAdminData] = useState<any>(null)
  const [instructorData, setInstructorData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push(LOGIN_ROUTE)
      return
    }
    if (!token || !role) return

    const fetchDashboard = async () => {
      setIsLoading(true)
      try {
        if (role === 'admin') {
          const [adminRes, instrRes] = await Promise.all([
            api.get<any>('/eace-learning/dashboard/admin', { token }),
            api.get<any>('/eace-learning/dashboard/instructor', { token }),
          ])
          if (adminRes.success && adminRes.data) setAdminData(adminRes.data)
          if (instrRes.success && instrRes.data)
            setInstructorData(instrRes.data)
        } else if (role === 'instructor') {
          const res = await api.get<any>(
            '/eace-learning/dashboard/instructor',
            { token }
          )
          if (res.success && res.data) setInstructorData(res.data)
        }
      } finally {
        setIsLoading(false)
      }
    }
    fetchDashboard()
  }, [token, role, status])

  if (isLoading)
    return <p className="p-8 text-muted-foreground">{t('title')}...</p>

  if (role !== 'admin' && role !== 'instructor') {
    return (
      <div className="flex items-center justify-center py-16">
        <p className="text-muted-foreground">
          You do not have permission to view this page.
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">{t('title')}</h1>
        <div className="flex gap-2">
          {role === 'admin' && (
            <Button asChild variant="outline" size="sm">
              <Link href={DASHBOARD_CREATE_CATEGORY_ROUTE}>
                <Plus className="mr-1 size-4" />
                {t('createCategory')}
              </Link>
            </Button>
          )}
          <Button asChild size="sm">
            <Link href={DASHBOARD_CREATE_COURSE_ROUTE}>
              <Plus className="mr-1 size-4" />
              {t('createCourse')}
            </Link>
          </Button>
        </div>
      </div>

      <DashboardContent
        role={role}
        adminData={adminData}
        instructorData={instructorData}
      />
    </div>
  )
}
