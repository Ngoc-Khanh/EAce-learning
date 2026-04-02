import { z } from 'zod'

export const loginSchema = (t: (key: string) => string) =>
  z.object({
    account: z.string().min(1, t('required')),
    password: z.string().min(1, t('required')),
  })

export type LoginFormValues = z.infer<ReturnType<typeof loginSchema>>

export const registerSchema = (t: (key: string) => string) =>
  z
    .object({
      firstName: z.string().min(1, t('required')),
      lastName: z.string().min(1, t('required')),
      username: z.string().min(3, t('usernameMin')),
      email: z.string().min(1, t('required')).email(t('emailInvalid')),
      password: z.string().min(6, t('passwordMin')),
      passwordConfirmation: z.string().min(1, t('required')),
    })
    .refine((data) => data.password === data.passwordConfirmation, {
      message: t('passwordMismatch'),
      path: ['passwordConfirmation'],
    })

export type RegisterFormValues = z.infer<ReturnType<typeof registerSchema>>

export const forgotPasswordSchema = (t: (key: string) => string) =>
  z.object({
    email: z.string().min(1, t('required')).email(t('emailInvalid')),
  })

export type ForgotPasswordFormValues = z.infer<
  ReturnType<typeof forgotPasswordSchema>
>

export const resetPasswordSchema = (t: (key: string) => string) =>
  z
    .object({
      newPassword: z.string().min(6, t('passwordMin')),
      confirmNewPassword: z.string().min(1, t('required')),
    })
    .refine((data) => data.newPassword === data.confirmNewPassword, {
      message: t('passwordMismatch'),
      path: ['confirmNewPassword'],
    })

export type ResetPasswordFormValues = z.infer<
  ReturnType<typeof resetPasswordSchema>
>
