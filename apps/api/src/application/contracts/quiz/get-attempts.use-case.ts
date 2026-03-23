import { IUseCase } from '@eace-learning/lib.common'
import {
  IGetAttemptsQueryDto,
  IGetAttemptsResponseDto,
} from '@eace-learning/lib.types'

export interface IGetAttemptsCommand extends IGetAttemptsQueryDto {
  quizGlobalId: string
  userGlobalId: string
}

export interface IGetAttemptsResult extends IGetAttemptsResponseDto {}

export interface IGetAttemptsUseCase extends IUseCase<
  IGetAttemptsCommand,
  IGetAttemptsResult
> {}

export const IGetAttemptsUseCase = Symbol('IGetAttemptsUseCase')
