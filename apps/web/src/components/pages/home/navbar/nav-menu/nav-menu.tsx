'use client'

import { Link } from '@/src/lib/i18n'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@workspace/ui/components/navigation-menu'
import { cn } from '@workspace/ui/lib/utils'

const navItems = [
  { href: '/#why-choose-us', label: 'Why Choose Us' },
  { href: '/#industries', label: 'Industries' },
  { href: '/#features', label: 'Features' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/#testimonials', label: 'Testimonials' },
]

export const NavMenu = ({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenu>) => {
  const { orientation } = props

  return (
    <NavigationMenu viewport={false} {...props}>
      <NavigationMenuList
        className={cn('gap-1', {
          'flex-col items-start gap-4': orientation === 'vertical',
        })}
      >
        {navItems.map((item) => (
          <NavigationMenuItem key={item.href}>
            <NavigationMenuLink
              asChild
              className={cn(
                'inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground',
                {
                  'text-xl': orientation === 'vertical',
                }
              )}
            >
              <Link href={item.href}>{item.label}</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}
