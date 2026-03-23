'use client'

import {
  APPS_ROUTE,
  FORGOT_PASSWORD_ROUTE,
  REGISTER_ROUTE,
} from '@/src/lib/consts/routes'
import { Link, useRouter } from '@/src/lib/i18n/routing'
import { loginSchema, type LoginFormValues } from '@/src/types/auth'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@workspace/ui/components/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@workspace/ui/components/form'
import { Input } from '@workspace/ui/components/input'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { signIn, useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import { useSearchParams } from 'next/navigation'
import * as React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

export default function LoginPage() {
  const t = useTranslations('auth.login')
  const tv = useTranslations('auth.validation')
  const router = useRouter()
  const searchParams = useSearchParams()
  const { status } = useSession()

  const callbackUrl = searchParams.get('callbackUrl') || APPS_ROUTE
  const [showPassword, setShowPassword] = React.useState(false)

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema(tv)),
    defaultValues: {
      account: '',
      password: '',
    },
  })

  const { isSubmitting } = form.formState

  React.useEffect(() => {
    if (status === 'authenticated') router.push(callbackUrl)
  }, [status, router, callbackUrl])

  if (status === 'loading' || status === 'authenticated') return null

  async function onSubmit(values: LoginFormValues) {
    try {
      const result = await signIn('credentials', {
        account: values.account,
        password: values.password,
        redirect: false,
      })

      if (result?.error) {
        toast.error(t('error'))
        return
      }

      toast.success(t('success'))
      router.push(callbackUrl)
    } catch {
      toast.error(t('error'))
    }
  }

  return (
    <>
      <h2 className="text-2xl font-semibold">{t('greeting')}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{t('description')}</p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <FormField
            control={form.control}
            name="account"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('account')}</FormLabel>
                <FormControl>
                  <Input
                    placeholder={t('accountPlaceholder')}
                    autoComplete="username"
                    autoFocus
                    disabled={isSubmitting}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center justify-between">
                  <FormLabel>{t('password')}</FormLabel>
                  <Link
                    href={FORGOT_PASSWORD_ROUTE}
                    className="text-xs text-muted-foreground hover:text-primary"
                    tabIndex={-1}
                  >
                    {t('forgotPassword')}
                  </Link>
                </div>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder={t('passwordPlaceholder')}
                      autoComplete="current-password"
                      disabled={isSubmitting}
                      className="pr-10"
                      {...field}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute top-1/2 right-1 size-7 -translate-y-1/2"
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
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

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
      </Form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t('noAccount')}{' '}
        <Link
          href={REGISTER_ROUTE}
          className="font-medium text-primary hover:underline"
        >
          {t('register')}
        </Link>
      </p>
    </>
  )
}
