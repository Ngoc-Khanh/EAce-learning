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
  jwt: {
    secret: string
    expiresIn: number
  }
}

export const IConfig = Symbol('IConfig')
