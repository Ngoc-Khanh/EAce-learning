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
  objectStorage: {
    documentStoreUri: URL
  }
}

export const IConfig = Symbol('IConfig')
