import { createNavigation } from 'next-intl/navigation'
import { defineRouting } from 'next-intl/routing'
import { LOCALE_COOKIE } from '../consts/cookies'
import { defaultLocale, locales } from './consts'

export const routing = defineRouting({
  locales,
  defaultLocale,
  localeCookie: { name: LOCALE_COOKIE },
})

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing)
