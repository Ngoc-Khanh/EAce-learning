import { getServerAuth } from '@/src/lib/auth/session'
import { LOGIN_ROUTE } from '@/src/lib/consts/routes'
import { UserRole } from '@/src/types/models'
import { redirect } from 'next/navigation'
import { AdminPanel } from './_components/admin-panel'

export default async function AdminPage() {
  const auth = await getServerAuth()
  if (!auth) redirect(LOGIN_ROUTE)

  if (auth.role?.toLowerCase() !== UserRole.ADMIN.toLowerCase()) {
    return (
      <div className="flex h-0 grow items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">
          You do not have permission to view this page.
        </p>
      </div>
    )
  }

  return (
    <div className="flex h-0 shrink-0 grow flex-col overflow-y-auto bg-background">
      <AdminPanel />
    </div>
  )
}
