import { IUseCase } from '@eace-learning/lib.common'

export interface IDeleteQuizCommand {
  quizGlobalId: string
  userGlobalId: string
}

export interface IDeleteQuizResult {
  message: string
}

export interface IDeleteQuizUseCase extends IUseCase<
  IDeleteQuizCommand,
  IDeleteQuizResult
> {}

export const IDeleteQuizUseCase = Symbol('IDeleteQuizUseCase')
