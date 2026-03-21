import { IUseCase } from '@eace-learning/lib.common'
import {
  ICreateReviewBodyDto,
  ICreateReviewResponseDto,
} from '@eace-learning/lib.types'

export interface ICreateReviewCommand extends ICreateReviewBodyDto {
  userGlobalId: string
}

export interface ICreateReviewResult extends ICreateReviewResponseDto {}

export interface ICreateReviewUseCase extends IUseCase<
  ICreateReviewCommand,
  ICreateReviewResult
> {}

export const ICreateReviewUseCase = Symbol('ICreateReviewUseCase')
