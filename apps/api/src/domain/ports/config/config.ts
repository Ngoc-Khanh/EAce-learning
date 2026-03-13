export type Env = 'development' | 'production' | 'staging';

export interface IConfig {
  port: number;
  env: Env;
}

export const IConfig = Symbol('IConfig');
