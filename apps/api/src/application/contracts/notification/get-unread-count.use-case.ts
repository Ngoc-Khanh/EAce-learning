import { IUseCase } from '@eace-learning/lib.common'
import { IUnreadCountResponseDto } from '@eace-learning/lib.types'

export interface IGetUnreadCountCommand {
  userGlobalId: string
}

export interface IGetUnreadCountResult extends IUnreadCountResponseDto {}

export interface IGetUnreadCountUseCase extends IUseCase<
  IGetUnreadCountCommand,
  IGetUnreadCountResult
> {}

export const IGetUnreadCountUseCase = Symbol('IGetUnreadCountUseCase')
