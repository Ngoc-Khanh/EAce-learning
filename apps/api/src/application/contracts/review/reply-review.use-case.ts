import { IUseCase } from '@eace-learning/lib.common'
import {
  IReplyReviewBodyDto,
  IReplyReviewResponseDto,
} from '@eace-learning/lib.types'

export interface IReplyReviewCommand extends IReplyReviewBodyDto {
  reviewGlobalId: string
  userGlobalId: string
}

export interface IReplyReviewResult extends IReplyReviewResponseDto {}

export interface IReplyReviewUseCase extends IUseCase<
  IReplyReviewCommand,
  IReplyReviewResult
> {}

export const IReplyReviewUseCase = Symbol('IReplyReviewUseCase')
