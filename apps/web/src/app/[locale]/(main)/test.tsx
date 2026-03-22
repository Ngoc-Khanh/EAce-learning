'use client'

import { Button } from '@workspace/ui/components/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@workspace/ui/components/card'
import { BookOpen, GraduationCap, Trophy, Users } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import {
  COURSES_ROUTE,
  LOGIN_ROUTE,
  MY_COURSES_ROUTE,
  PROFILE_ROUTE,
  REGISTER_ROUTE,
  ROOT_ROUTE,
} from 'src/lib/consts/routes'
import { Link } from 'src/lib/i18n'

export default function Page() {
  const t = useTranslations('layout')
  const { data: session } = useSession()

  const features = [
    { icon: BookOpen, title: t('features.courses'), desc: t('features.coursesDesc') },
    { icon: Users, title: t('features.instructors'), desc: t('features.instructorsDesc') },
    { icon: Trophy, title: t('features.certificates'), desc: t('features.certificatesDesc') },
    { icon: GraduationCap, title: t('features.anytime'), desc: t('features.anytimeDesc') },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center gap-8 px-4 py-24 text-center">
        <div className="flex size-20 items-center justify-center rounded-3xl bg-primary text-primary-foreground shadow-lg">
          <GraduationCap className="size-10" />
        </div>
        <div className="max-w-2xl space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {session ? t('welcome.title') : t('hero.title')}
          </h1>
          <p className="text-lg text-muted-foreground">
            {session ? t('welcome.description') : t('hero.description')}
          </p>
        </div>
        <div className="flex gap-3">
          {session ? (
            <>
              <Button asChild size="lg">
                <Link href={MY_COURSES_ROUTE}>{t('welcome.continueLearning')}</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href={PROFILE_ROUTE}>{t('welcome.viewProfile')}</Link>
              </Button>
            </>
          ) : (
            <>
              <Button asChild size="lg">
                <Link href={REGISTER_ROUTE}>{t('hero.getStarted')}</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href={COURSES_ROUTE}>{t('hero.exploreCourses')}</Link>
              </Button>
            </>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto grid w-full max-w-5xl gap-6 px-4 pb-24 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <Card key={feature.title}>
            <CardHeader className="pb-2">
              <feature.icon className="mb-2 size-8 text-primary" />
              <CardTitle className="text-base">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{feature.desc}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  )
}
