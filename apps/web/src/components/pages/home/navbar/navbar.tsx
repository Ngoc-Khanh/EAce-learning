import { Logo } from '@/src/components/shared/logo'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@workspace/ui/components/popover'
import { MenuIcon, XIcon } from 'lucide-react'
import { NavMenu } from './nav-menu'

export function Navbar() {
  return (
    <div className="mx-auto max-w-(--breakpoint-xl) px-6">
      <nav className="flex h-20 w-full items-center justify-between">
        <Logo />

        {/* Desktop navigation menu */}
        <div className="hidden md:flex">
          <NavMenu />
        </div>

        {/* Mobile navigation menu */}
        <Popover modal>
          <PopoverTrigger className="group md:hidden">
            <MenuIcon className="group-data-[state=open]:hidden" />
            <XIcon className="hidden group-data-[state=open]:block" />
          </PopoverTrigger>
          <PopoverContent
            sideOffset={28}
            className="h-[calc(100svh-3rem)] w-screen animate-none! rounded-none border-none bg-background"
          >
            <NavMenu orientation="vertical" />
          </PopoverContent>
        </Popover>
      </nav>
    </div>
  )
}
