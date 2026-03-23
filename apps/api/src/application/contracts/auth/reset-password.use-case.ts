import { IUseCase } from '@eace-learning/lib.common'
import {
  IResetPasswordBodyDto,
  IResetPasswordResponseDto,
} from '@eace-learning/lib.types'

export interface IResetPasswordCommand extends IResetPasswordBodyDto {}

export interface IResetPasswordResult extends IResetPasswordResponseDto {}

export interface IResetPasswordUseCase extends IUseCase<
  IResetPasswordCommand,
  IResetPasswordResult
> {}

export const IResetPasswordUseCase = Symbol('IResetPasswordUseCase')
