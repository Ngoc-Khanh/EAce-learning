'use client'

import { Button } from '@workspace/ui/components/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@workspace/ui/components/card'
import { Input } from '@workspace/ui/components/input'
import { Label } from '@workspace/ui/components/label'
import { Eye, EyeOff, GraduationCap, Loader2 } from 'lucide-react'
import { signIn, useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import * as React from 'react'
import { toast } from 'sonner'
import { LOGIN_ROUTE, ROOT_ROUTE } from 'src/lib/consts/routes'
import { Link, useRouter } from 'src/lib/i18n'
import { api } from 'src/lib/services/api'

export default function RegisterPage() {
  const t = useTranslations('auth.register')
  const tv = useTranslations('auth.validation')
  const router = useRouter()
  const { status } = useSession()

  const [showPassword, setShowPassword] = React.useState(false)
  const [showConfirm, setShowConfirm] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  // Redirect if already authenticated
  React.useEffect(() => {
    if (status === 'authenticated') {
      router.push(ROOT_ROUTE)
    }
  }, [status, router])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const username = formData.get('username') as string
    const email = formData.get('email') as string
    const firstName = formData.get('firstName') as string
    const lastName = formData.get('lastName') as string
    const password = formData.get('password') as string
    const passwordConfirmation = formData.get(
      'passwordConfirmation'
    ) as string

    if (!username || username.length < 3) {
      toast.error(tv('usernameMin'))
      setIsSubmitting(false)
      return
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error(tv('emailInvalid'))
      setIsSubmitting(false)
      return
    }

    if (!password || password.length < 6) {
      toast.error(tv('passwordMin'))
      setIsSubmitting(false)
      return
    }

    if (password !== passwordConfirmation) {
      toast.error(tv('passwordMismatch'))
      setIsSubmitting(false)
      return
    }

    try {
      const res = await api.post('/eace-learning/auths/register', {
        username,
        email,
        firstName,
        lastName,
        password,
        passwordConfirmation,
      })

      if (!res.success) {
        toast.error(res.message?.[0] ?? t('error'))
        return
      }

      toast.success(t('success'))

      // Auto-login after successful registration
      const loginResult = await signIn('credentials', {
        account: email,
        password,
        redirect: false,
      })

      if (loginResult?.error) {
        // Login failed, redirect to login page
        router.push(LOGIN_ROUTE)
      } else {
        router.push(ROOT_ROUTE)
      }
    } catch {
      toast.error(t('error'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card>
      <CardHeader className="text-center">
        <div className="mx-auto mb-2 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <GraduationCap className="size-6" />
        </div>
        <CardTitle className="text-2xl">{t('title')}</CardTitle>
        <CardDescription>{t('description')}</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">{t('firstName')}</Label>
              <Input
                id="firstName"
                name="firstName"
                placeholder={t('firstNamePlaceholder')}
                required
                autoFocus
                disabled={isSubmitting}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">{t('lastName')}</Label>
              <Input
                id="lastName"
                name="lastName"
                placeholder={t('lastNamePlaceholder')}
                required
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="username">{t('username')}</Label>
            <Input
              id="username"
              name="username"
              placeholder={t('usernamePlaceholder')}
              required
              autoComplete="username"
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">{t('email')}</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder={t('emailPlaceholder')}
              required
              autoComplete="email"
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">{t('password')}</Label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder={t('passwordPlaceholder')}
                required
                autoComplete="new-password"
                disabled={isSubmitting}
                className="pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                className="absolute top-1/2 right-2 -translate-y-1/2"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="passwordConfirmation">
              {t('passwordConfirmation')}
            </Label>
            <div className="relative">
              <Input
                id="passwordConfirmation"
                name="passwordConfirmation"
                type={showConfirm ? 'text' : 'password'}
                placeholder={t('passwordConfirmationPlaceholder')}
                required
                autoComplete="new-password"
                disabled={isSubmitting}
                className="pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                className="absolute top-1/2 right-2 -translate-y-1/2"
                onClick={() => setShowConfirm(!showConfirm)}
                tabIndex={-1}
              >
                {showConfirm ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </Button>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                {t('submitting')}
              </>
            ) : (
              t('submit')
            )}
          </Button>
        </form>
      </CardContent>

      <CardFooter className="justify-center">
        <p className="text-sm text-muted-foreground">
          {t('hasAccount')}{' '}
          <Link
            href={LOGIN_ROUTE}
            className="font-medium text-primary hover:underline"
          >
            {t('login')}
          </Link>
        </p>
      </CardFooter>
    </Card>
  )
}
