import { APPS_ROUTE } from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n'
import { GraduationCap } from 'lucide-react'
import { AccountDropdown } from './account-dropdown'
import { AdminNav } from './admin-nav/admin-nav'
import { DashboardButton } from './dashboard-button'
import { EnvNav } from './env-nav'
import { Nav } from './nav'
import { NotificationBell } from './notification-bell'

export function Header() {
  return (
    <div className="flex h-14 items-center">
      <div className="flex min-w-0 flex-1 items-center pr-2 pl-3 min-[1280px]:pr-3">
        <Link
          href={APPS_ROUTE}
          className="flex h-8 shrink-0 items-center justify-center gap-2 px-0.5 font-bold text-foreground"
        >
          <GraduationCap className="size-8 text-primary" />
          <span className="hidden sm:inline">EAce Learning</span>
        </Link>
      </div>
      <div className="flex items-center space-x-1">
        <Nav />
      </div>
      <div className="flex min-w-0 flex-1 items-center justify-end gap-2 pr-3 pl-2 min-[1280px]:pl-3">
        <EnvNav />
        <AdminNav />
        <DashboardButton />
        <NotificationBell />
        <AccountDropdown />
      </div>
    </div>
  )
}
