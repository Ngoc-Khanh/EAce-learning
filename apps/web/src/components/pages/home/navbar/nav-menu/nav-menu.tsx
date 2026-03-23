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
  { href: '/#why-choose-us', label: 'Tại Sao Chọn Chúng Tôi' },
  { href: '/#industries', label: 'Danh Mục' },
  { href: '/#features', label: 'Tính Năng' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/#testimonials', label: 'Đánh Giá' },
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
