'use client'

import { LOGIN_ROUTE } from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n/routing'
import { api } from '@/src/lib/services/api'
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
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
import { ArrowLeft, Loader2 } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

export default function ForgotPasswordPage() {
  const t = useTranslations('auth.forgotPassword')
  const tv = useTranslations('auth.validation')

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema(tv)),
    defaultValues: {
      email: '',
    },
  })

  const { isSubmitting } = form.formState

  async function onSubmit(values: ForgotPasswordFormValues) {
    try {
      const res = await api.post<{ message: string }>(
        '/eace-learning/auths/forgot-password',
        { email: values.email }
      )
      if (res.success) {
        toast.success(t('success'))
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
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('email')}</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder={t('emailPlaceholder')}
                    autoComplete="email"
                    autoFocus
                    disabled={isSubmitting}
                    {...field}
                  />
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
