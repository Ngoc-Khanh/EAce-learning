import { getServerAuth } from '@/src/lib/auth/session'
import { api } from '@/src/lib/services/api'
import type {
  IAdminDashboardResponseDto,
  IInstructorDashboardResponseDto,
} from '@/src/types/models'
import { UserRole } from '@/src/types/models'
import { redirect } from 'next/navigation'
import { LOGIN_ROUTE } from '@/src/lib/consts/routes'
import { DashboardContent } from './_components/dashboard-content'

export default async function DashboardPage() {
  const auth = await getServerAuth()
  if (!auth) redirect(LOGIN_ROUTE)

  const role = auth.role?.toLowerCase()
  if (role !== UserRole.ADMIN.toLowerCase() && role !== UserRole.INSTRUCTOR.toLowerCase()) {
    return (
      <div className="flex h-0 grow items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">
          You do not have permission to view this page.
        </p>
      </div>
    )
  }

  let adminData: IAdminDashboardResponseDto | null = null
  let instructorData: IInstructorDashboardResponseDto | null = null

  if (role === UserRole.ADMIN.toLowerCase()) {
    const [adminRes, instrRes] = await Promise.all([
      api.get<IAdminDashboardResponseDto>('/eace-learning/dashboard/admin', {
        token: auth.token,
      }),
      api.get<IInstructorDashboardResponseDto>(
        '/eace-learning/dashboard/instructor',
        { token: auth.token },
      ),
    ])
    if (adminRes.success && adminRes.data) adminData = adminRes.data
    if (instrRes.success && instrRes.data) instructorData = instrRes.data
  } else {
    const res = await api.get<IInstructorDashboardResponseDto>(
      '/eace-learning/dashboard/instructor',
      { token: auth.token },
    )
    if (res.success && res.data) instructorData = res.data
  }

  return (
    <div className="flex h-0 shrink-0 grow flex-col overflow-y-auto bg-background">
      <DashboardContent
        role={role}
        adminData={adminData}
        instructorData={instructorData}
      />
    </div>
  )
}
