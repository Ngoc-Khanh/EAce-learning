import { ADMIN_ROUTE } from '@/src/lib/consts/routes'
import { redirect } from 'next/navigation'

export default function AdminUsersPage() {
  redirect(ADMIN_ROUTE)
}
