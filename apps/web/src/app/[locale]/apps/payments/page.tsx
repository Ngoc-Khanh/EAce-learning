import { getServerAuth } from '@/src/lib/auth/session'
import { LOGIN_ROUTE } from '@/src/lib/consts/routes'
import { redirect } from 'next/navigation'
import { PaymentsClient } from './_components/payments-client'

export default async function PaymentsPage() {
  const auth = await getServerAuth()
  if (!auth) redirect(LOGIN_ROUTE)

  return <PaymentsClient />
}
