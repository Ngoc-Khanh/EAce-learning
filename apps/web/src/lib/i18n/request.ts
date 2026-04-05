import merge from 'deepmerge'
import { getRequestConfig } from 'next-intl/server'
import { defaultLocale, locales } from './consts'

const messages = new Map<string, any>()

async function loadMessages(locale: string, prefix: string) {
  return (await import(`./locales/${locale}/${prefix}.json`)).default
}

async function getMessages(locale: string) {
  const isDev = process.env.NODE_ENV === 'development'
  if (!isDev && messages.has(locale)) return messages.get(locale)

  const aggregated = merge.all(
    await Promise.all([
      loadMessages(locale, 'common'),
      loadMessages(locale, 'auth'),
      loadMessages(locale, 'layout'),
      loadMessages(locale, 'courses'),
      loadMessages(locale, 'home'),
    ])
  )

  messages.set(locale, aggregated)

  return aggregated
}

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale

  if (!locale || !locales.includes(locale as any)) locale = defaultLocale

  return {
    locale,
    messages: merge(
      await getMessages(defaultLocale),
      await getMessages(locale)
    ),
  }
})
