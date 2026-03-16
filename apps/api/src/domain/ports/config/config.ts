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
}

export const IConfig = Symbol('IConfig')
