import { IUseCase } from '@eace-learning/lib.common'
import {
  IChangePasswordBodyDto,
  IChangePasswordResponseDto,
} from '@eace-learning/lib.types'

export interface IChangePasswordCommand extends IChangePasswordBodyDto {
  userGlobalId: string
}

export interface IChangePasswordResult extends IChangePasswordResponseDto {}

export interface IChangePasswordUseCase extends IUseCase<
  IChangePasswordCommand,
  IChangePasswordResult
> {}

export const IChangePasswordUseCase = Symbol('IChangePasswordUseCase')
