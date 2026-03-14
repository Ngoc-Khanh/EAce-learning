import { ModuleMetadata } from '@nestjs/common'

export interface IModuleAsyncOptions<T> extends Pick<
  ModuleMetadata,
  'imports'
> {
  global?: boolean
  inject?: any[]
  useFactory: (...args: any[]) => Promise<T> | T
}
