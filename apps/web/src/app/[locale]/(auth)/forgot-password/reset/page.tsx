'use client'

import { LOGIN_ROUTE } from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n/routing'
import { api } from '@/src/lib/services/api'
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from '@/src/types/auth'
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
import { ArrowLeft, Eye, EyeOff, Loader2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

export default function ResetPasswordPage() {
  const t = useTranslations('auth.resetPassword')
  const tv = useTranslations('auth.validation')
  const searchParams = useSearchParams()
  const router = useRouter()
  const token = searchParams.get('token')

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema(tv)),
    defaultValues: {
      newPassword: '',
      confirmNewPassword: '',
    },
  })

  const { isSubmitting } = form.formState

  if (!token) {
    return (
      <>
        <h2 className="text-2xl font-semibold">{t('title')}</h2>
        <p className="mt-2 text-sm text-destructive">{t('invalidToken')}</p>
        <div className="mt-6 text-center">
          <Link
            href={LOGIN_ROUTE}
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="size-3" />
            {t('backToLogin')}
          </Link>
        </div>
      </>
    )
  }

  async function onSubmit(values: ResetPasswordFormValues) {
    try {
      const res = await api.post<{ message: string }>(
        '/eace-learning/auths/reset-password',
        {
          token,
          newPassword: values.newPassword,
          confirmNewPassword: values.confirmNewPassword,
        }
      )
      if (res.success) {
        toast.success(t('success'))
        router.push(LOGIN_ROUTE)
      } else {
        toast.error(res.message?.[0] ?? t('error'))
      }
    } catch {
      toast.error(t('error'))
    }
  }

  return (
    <>
      <h2 className="text-2xl font-semibold">{t('title')}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{t('description')}</p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <FormField
            control={form.control}
            name="newPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('newPassword')}</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder={t('newPasswordPlaceholder')}
                      disabled={isSubmitting}
                      className="pr-10"
                      {...field}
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
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirmNewPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('confirmPassword')}</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showConfirm ? 'text' : 'password'}
                      placeholder={t('confirmPasswordPlaceholder')}
                      disabled={isSubmitting}
                      className="pr-10"
                      {...field}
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

      <div className="mt-6 text-center">
        <Link
          href={LOGIN_ROUTE}
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="size-3" />
          {t('backToLogin')}
        </Link>
      </div>
    </>
  )
}
