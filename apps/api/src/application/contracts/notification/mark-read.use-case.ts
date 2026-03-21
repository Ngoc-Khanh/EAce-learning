import { IUseCase } from '@eace-learning/lib.common'
import { IMarkNotificationReadResponseDto } from '@eace-learning/lib.types'

export interface IMarkReadCommand {
  notificationGlobalId: string
  userGlobalId: string
}

export interface IMarkReadResult extends IMarkNotificationReadResponseDto {}

export interface IMarkReadUseCase extends IUseCase<
  IMarkReadCommand,
  IMarkReadResult
> {}

export const IMarkReadUseCase = Symbol('IMarkReadUseCase')
