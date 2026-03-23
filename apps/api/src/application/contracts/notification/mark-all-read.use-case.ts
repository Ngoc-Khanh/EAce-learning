import { IUseCase } from '@eace-learning/lib.common'

export interface IMarkAllReadCommand {
  userGlobalId: string
}

export interface IMarkAllReadResult {
  message: string
  count: number
}

export interface IMarkAllReadUseCase extends IUseCase<
  IMarkAllReadCommand,
  IMarkAllReadResult
> {}

export const IMarkAllReadUseCase = Symbol('IMarkAllReadUseCase')
