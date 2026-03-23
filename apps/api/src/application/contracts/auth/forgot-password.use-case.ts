import { IUseCase } from '@eace-learning/lib.common'
import {
  IForgotPasswordBodyDto,
  IForgotPasswordResponseDto,
} from '@eace-learning/lib.types'

export interface IForgotPasswordCommand extends IForgotPasswordBodyDto {}

export interface IForgotPasswordResult extends IForgotPasswordResponseDto {}

export interface IForgotPasswordUseCase extends IUseCase<
  IForgotPasswordCommand,
  IForgotPasswordResult
> {}

export const IForgotPasswordUseCase = Symbol('IForgotPasswordUseCase')
