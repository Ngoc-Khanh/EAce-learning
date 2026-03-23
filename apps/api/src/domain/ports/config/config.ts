export type Env = 'development' | 'production' | 'staging'

export interface IConfig {
  port: number
  env: Env
  database: {
    default: string
  }
  redis: {
    default: string
  }
  cloudinary: {
    default: string
  }
  jwt: {
    secret: string
    expiresIn: number
  }
  smtp: {
    host: string
    port: number
    user: string
    pass: string
  }
  app: {
    frontendUrl: string
  }
}

export const IConfig = Symbol('IConfig')
