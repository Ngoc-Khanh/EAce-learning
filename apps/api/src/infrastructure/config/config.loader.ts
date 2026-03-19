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
    jwt: {
      secret: process.env.JWT_SECRET!,
      expiresIn: +(process.env.JWT_EXPIRES_IN ?? 3600),
    },
  }
}
