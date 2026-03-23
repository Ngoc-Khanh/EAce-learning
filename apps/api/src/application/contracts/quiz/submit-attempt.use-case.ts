import { IUseCase } from '@eace-learning/lib.common'
import {
  ISubmitAttemptBodyDto,
  ISubmitAttemptResponseDto,
} from '@eace-learning/lib.types'

export interface ISubmitAttemptCommand extends ISubmitAttemptBodyDto {
  quizGlobalId: string
  userGlobalId: string
}

export interface ISubmitAttemptResult extends ISubmitAttemptResponseDto {}

export interface ISubmitAttemptUseCase extends IUseCase<
  ISubmitAttemptCommand,
  ISubmitAttemptResult
> {}

export const ISubmitAttemptUseCase = Symbol('ISubmitAttemptUseCase')
