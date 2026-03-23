'use client'

import { LOGIN_ROUTE } from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n'
import { api } from '@/src/lib/services/api'
import type {
  IAdminDashboardResponseDto,
  IInstructorDashboardResponseDto,
} from '@/src/types/models'
import { UserRole } from '@/src/types/models'
import {
  DASHBOARD_CREATE_CATEGORY_ROUTE,
  DASHBOARD_CREATE_COURSE_ROUTE,
} from '@/src/lib/consts/routes'
import { Button } from '@workspace/ui/components/button'
import { Plus } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { DashboardContent } from './_components/dashboard-content'

export default function DashboardPage() {
  const t = useTranslations('dashboard')
  const { data: session, status } = useSession()
  const router = useRouter()
  const token = session?.user?.accessToken
  const role = session?.user?.role?.toLowerCase()

  const [adminData, setAdminData] = useState<IAdminDashboardResponseDto | null>(null)
  const [instructorData, setInstructorData] = useState<IInstructorDashboardResponseDto | null>(null)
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
        if (role === UserRole.ADMIN.toLowerCase()) {
          const [adminRes, instrRes] = await Promise.all([
            api.get<IAdminDashboardResponseDto>('/eace-learning/dashboard/admin', { token }),
            api.get<IInstructorDashboardResponseDto>('/eace-learning/dashboard/instructor', { token }),
          ])
          if (adminRes.success && adminRes.data) setAdminData(adminRes.data)
          if (instrRes.success && instrRes.data)
            setInstructorData(instrRes.data)
        } else if (role === UserRole.INSTRUCTOR.toLowerCase()) {
          const res = await api.get<IInstructorDashboardResponseDto>(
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

  if (role !== UserRole.ADMIN.toLowerCase() && role !== UserRole.INSTRUCTOR.toLowerCase()) {
    return (
      <div className="flex items-center justify-center py-16">
        <p className="text-muted-foreground">
          {t('noPermission', { defaultValue: 'You do not have permission to view this page.' })}
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">{t('title')}</h1>
        <div className="flex gap-2">
          {role === UserRole.ADMIN.toLowerCase() && (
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
