import { IUseCase } from '@eace-learning/lib.common'
import { IGetProfileResponseDto } from '@eace-learning/lib.types'

export interface IGetProfileCommand {
  globalId: string
}

export interface IGetProfileResult extends IGetProfileResponseDto {}

export interface IGetProfileUseCase extends IUseCase<
  IGetProfileCommand,
  IGetProfileResult
> {}

export const IGetProfileUseCase = Symbol('IGetProfileUseCase')
