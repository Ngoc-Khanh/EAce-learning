export type Env = 'development' | 'production' | 'staging'

const APP_ENV: Env = (process.env.NODE_ENV as Env) || 'development'

export const isDev = APP_ENV === 'development'

export const isStaging = APP_ENV === 'staging'

export const isProd = APP_ENV === 'production'
