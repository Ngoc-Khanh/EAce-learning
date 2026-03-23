import { IUseCase } from '@eace-learning/lib.common'
import {
  IResetProgressBodyDto,
  IResetProgressResponseDto,
} from '@eace-learning/lib.types'

export interface IResetProgressCommand extends IResetProgressBodyDto {
  userGlobalId: string
}

export interface IResetProgressResult extends IResetProgressResponseDto {}

export interface IResetProgressUseCase extends IUseCase<
  IResetProgressCommand,
  IResetProgressResult
> {}

export const IResetProgressUseCase = Symbol('IResetProgressUseCase')
