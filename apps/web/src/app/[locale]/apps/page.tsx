import { MY_COURSES_ROUTE } from '@/src/lib/consts/routes'
import { redirect } from '@/src/lib/i18n/routing'
import { getLocale } from 'next-intl/server'

const AppsPage = async () => {
  const locale = await getLocale()
  redirect({ href: MY_COURSES_ROUTE, locale })
}

export default AppsPage
