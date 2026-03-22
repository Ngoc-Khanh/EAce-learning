import { APPS_ROUTE } from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n'
import { GraduationCap } from 'lucide-react'
import { AccountDropdown } from './account-dropdown'
import { DashboardButton } from './dashboard-button'
import { EnvNav } from './env-nav'
import { Nav } from './nav'

export function Header() {
  return (
    <div className="flex h-14 items-center">
      <div className="flex min-w-0 flex-1 items-center pr-2 pl-3 min-[1280px]:pr-3">
        <Link
          href={APPS_ROUTE}
          className="flex items-center gap-2 font-bold text-white"
        >
          <GraduationCap className="size-6 text-primary" />
          <span className="hidden sm:inline">EAce Learning</span>
        </Link>
      </div>
      <Nav />
      <div className="flex min-w-0 flex-1 items-center justify-end pr-3 pl-2 min-[1280px]:pl-3">
        <EnvNav />
        <div className="mr-2">
          <DashboardButton />
        </div>
        <AccountDropdown />
      </div>
    </div>
  )
}
