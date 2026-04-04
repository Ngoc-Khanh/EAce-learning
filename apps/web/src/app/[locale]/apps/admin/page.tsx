import { getServerAuth } from '@/src/lib/auth/session'
import { LOGIN_ROUTE, MY_COURSES_ROUTE } from '@/src/lib/consts/routes'
import { UserRole } from '@/src/types/models'
import { redirect } from 'next/navigation'
import { AdminPanel } from './_components/admin-panel'

export default async function AdminPage() {
  const auth = await getServerAuth()
  if (!auth) redirect(LOGIN_ROUTE)

  if (auth.role?.toLowerCase() !== UserRole.ADMIN.toLowerCase()) {
    redirect(MY_COURSES_ROUTE)
  }

  return (
    <div className="flex h-0 shrink-0 grow flex-col overflow-y-auto bg-background">
      <AdminPanel />
    </div>
  )
}
