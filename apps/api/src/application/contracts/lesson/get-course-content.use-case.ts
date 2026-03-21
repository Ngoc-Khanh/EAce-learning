import { IUseCase } from '@eace-learning/lib.common'
import { IGetCourseContentResponseDto } from '@eace-learning/lib.types'

export interface IGetCourseContentCommand {
  courseSlug: string
}

export interface IGetCourseContentResult extends IGetCourseContentResponseDto {}

export interface IGetCourseContentUseCase extends IUseCase<
  IGetCourseContentCommand,
  IGetCourseContentResult
> {}

export const IGetCourseContentUseCase = Symbol('IGetCourseContentUseCase')
