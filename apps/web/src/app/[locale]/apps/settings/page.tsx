import { PROFILE_ROUTE } from '@/src/lib/consts/routes'
import { redirect } from '@/src/lib/i18n/routing'
import { getLocale } from 'next-intl/server'

export default async function SettingsPage() {
  const locale = await getLocale()
  redirect({ href: PROFILE_ROUTE, locale })
}
