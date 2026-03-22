import { z } from 'zod'

export const loginSchema = (t: (key: string) => string) =>
  z.object({
    account: z.string().min(1, t('required')),
    password: z.string().min(1, t('required')),
  })

export type LoginFormValues = z.infer<ReturnType<typeof loginSchema>>
