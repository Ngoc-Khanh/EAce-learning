import { IUseCase } from '@eace-learning/lib.common'
import { IGetQuizResponseDto } from '@eace-learning/lib.types'

export interface IGetQuizCommand {
  quizGlobalId: string
}

export interface IGetQuizResult extends IGetQuizResponseDto {}

export interface IGetQuizUseCase extends IUseCase<
  IGetQuizCommand,
  IGetQuizResult
> {}

export const IGetQuizUseCase = Symbol('IGetQuizUseCase')
