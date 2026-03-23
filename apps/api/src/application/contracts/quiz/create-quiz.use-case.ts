import { IUseCase } from '@eace-learning/lib.common'
import {
  ICreateQuizBodyDto,
  ICreateQuizResponseDto,
} from '@eace-learning/lib.types'

export interface ICreateQuizCommand extends ICreateQuizBodyDto {
  userGlobalId: string
}

export interface ICreateQuizResult extends ICreateQuizResponseDto {}

export interface ICreateQuizUseCase extends IUseCase<
  ICreateQuizCommand,
  ICreateQuizResult
> {}

export const ICreateQuizUseCase = Symbol('ICreateQuizUseCase')
