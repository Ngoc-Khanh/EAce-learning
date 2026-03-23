import { IUseCase } from '@eace-learning/lib.common'
import {
  IGetCourseReviewResponseDto,
  IGetCourseReviewsQueryDto,
} from '@eace-learning/lib.types'

export interface IGetCourseReviewsCommand extends IGetCourseReviewsQueryDto {
  courseGlobalId: string
}

export interface IGetCourseReviewsResult extends IGetCourseReviewResponseDto {}

export interface IGetCourseReviewsUseCase extends IUseCase<
  IGetCourseReviewsCommand,
  IGetCourseReviewsResult
> {}

export const IGetCourseReviewsUseCase = Symbol('IGetCourseReviewsUseCase')
