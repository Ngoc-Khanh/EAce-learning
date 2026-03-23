'use client'

import { Locale, localeOptions, locales } from '@/src/lib/i18n/consts'
import { usePathname, useRouter } from '@/src/lib/i18n/routing'
import { Separator } from '@workspace/ui/components/separator'
import { useLocale } from 'next-intl'
import dynamic from 'next/dynamic'
import { FC } from 'react'
import { LocaleLoginSelect } from './locale-login-select'

const ThemeSelector = dynamic(
  () =>
    import('@/src/components/shared/theme-selector').then(
      (mod) => mod.ThemeSelector
    ),
  {
    ssr: false,
    loading: () => <div className="size-8 bg-transparent" />,
  }
)

export const Header: FC = () => {
  const locale = useLocale() as Locale
  const router = useRouter()
  const pathname = usePathname()

  const items = locales.map((l) => ({ value: l, name: localeOptions[l] }))

  return (
    <div className="flex w-full items-center justify-between p-6">
      <div className="flex items-center gap-1">
        <p className="text-3xl font-bold">EAce Learning</p>
      </div>

      <div className="flex items-center gap-1">
        <LocaleLoginSelect
          value={locale}
          items={items}
          onChange={(value) => {
            if (value !== locale)
              router.replace(pathname, { locale: value as Locale })
          }}
        />
        <Separator
          orientation="vertical"
          className="mx-2 h-4 self-center-safe!"
        />
        <ThemeSelector />
      </div>
    </div>
  )
}
