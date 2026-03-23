import { Env, IConfig } from 'src/domain/ports/config'

export function loadConfig(): IConfig {
  return {
    port: +(process.env.PORT ?? 8000),
    env: ['development', 'production', 'staging'].includes(
      process.env.NODE_ENV ?? ''
    )
      ? (process.env.NODE_ENV as Env)
      : 'development',
    database: {
      default: process.env.DATABASE_URI!,
    },
    redis: {
      default: process.env.REDIS_URI!,
    },
    cloudinary: {
      default: process.env.CLOUDINARY_URI!,
    },
    jwt: {
      secret: process.env.JWT_SECRET!,
      expiresIn: +(process.env.JWT_EXPIRES_IN ?? 3600),
    },
    smtp: {
      host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
      port: +(process.env.SMTP_PORT ?? 587),
      user: process.env.SMTP_USER!,
      pass: process.env.SMTP_PASS!,
    },
    app: {
      frontendUrl: process.env.FRONTEND_URL ?? 'http://localhost:3000',
    },
  }
}
