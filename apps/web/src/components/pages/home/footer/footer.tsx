'use client'

import { Logo } from '@/src/components/shared/logo'
import { Separator } from '@workspace/ui/components/separator'
import { GlobeIcon, MailIcon, MessageCircleIcon } from 'lucide-react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'

export const Footer = () => {
  const t = useTranslations('home.footer')

  const sections = [
    {
      title: t('courses'),
      links: [
        { title: t('it'), href: '/#' },
        { title: t('business'), href: '/#' },
        { title: t('design'), href: '/#' },
        { title: t('languages'), href: '/#' },
        { title: t('allCategories'), href: '/#' },
      ],
    },
    {
      title: t('platform'),
      links: [
        { title: t('features'), href: '/#features' },
        { title: t('becomeInstructor'), href: '/#' },
        { title: t('faq'), href: '/#faq' },
        { title: t('reviews'), href: '/#testimonials' },
      ],
    },
    {
      title: t('support'),
      links: [
        { title: t('helpCenter'), href: '/#' },
        { title: t('contact'), href: '/#' },
        { title: t('community'), href: '/#' },
      ],
    },
    {
      title: t('legal'),
      links: [
        { title: t('privacy'), href: '/#' },
        { title: t('terms'), href: '/#' },
        { title: t('cookies'), href: '/#' },
      ],
    },
  ]

  return (
    <footer className="border-t bg-muted px-6 py-2 dark:bg-card">
      <div className="mx-auto max-w-7xl">
        <div className="pt-8 pb-12">
          <div className="mt-10 grid grid-cols-2 gap-12 sm:grid-cols-4 lg:grid-cols-6">
            <div className="col-span-full lg:col-span-2">
              <Link href="/" className="inline-flex items-center gap-2">
                <Logo />
              </Link>
              <p className="mt-1.5 text-muted-foreground">{t('tagline')}</p>
            </div>
            {sections.map(({ title, links }) => (
              <div key={title}>
                <h3 className="text-lg font-semibold">{title}</h3>
                <ul className="mt-3 flex flex-col gap-2">
                  {links.map(({ title, href }) => (
                    <li key={title}>
                      <Link
                        href={href}
                        className="text-muted-foreground hover:text-primary"
                      >
                        {title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <Separator />
        <div className="flex flex-col-reverse items-center justify-center gap-6 px-2 pt-6 pb-4 sm:flex-row sm:justify-between">
          <p className="text-sm font-medium text-muted-foreground">
            &copy; {new Date().getFullYear()} EAce Learning. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/">
              <GlobeIcon className="h-5 w-5 text-muted-foreground" />
            </Link>
            <Link href="/">
              <MessageCircleIcon className="h-5 w-5 text-muted-foreground" />
            </Link>
            <Link href="/">
              <MailIcon className="h-5 w-5 text-muted-foreground" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
