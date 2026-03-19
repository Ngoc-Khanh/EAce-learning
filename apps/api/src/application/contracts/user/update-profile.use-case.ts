import { IUseCase } from '@eace-learning/lib.common'
import {
  IUpdateProfileParamsDto,
  IUpdateProfileResponseDto,
} from '@eace-learning/lib.types'

export interface IUpdateProfileCommand extends IUpdateProfileParamsDto {
  globalId: string
}

export interface IUpdateProfileResult extends IUpdateProfileResponseDto {}

export interface IUpdateProfileUseCase extends IUseCase<
  IUpdateProfileCommand,
  IUpdateProfileResult
> {}

export const IUpdateProfileUseCase = Symbol('IUpdateProfileUseCase')
