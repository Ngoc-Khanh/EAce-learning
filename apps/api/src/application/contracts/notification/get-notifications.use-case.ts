import { IUseCase } from '@eace-learning/lib.common'
import {
  IGetNotificationsQueryDto,
  IGetNotificationsResponseDto,
} from '@eace-learning/lib.types'

export interface IGetNotificationsCommand extends IGetNotificationsQueryDto {
  userGlobalId: string
}

export interface IGetNotificationsResult extends IGetNotificationsResponseDto {}

export interface IGetNotificationsUseCase extends IUseCase<
  IGetNotificationsCommand,
  IGetNotificationsResult
> {}

export const IGetNotificationsUseCase = Symbol('IGetNotificationsUseCase')
