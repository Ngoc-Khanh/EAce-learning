import { IUseCase } from '@eace-learning/lib.common'
import { IGetCourseResponseDto } from '@eace-learning/lib.types'

export interface IGetCourseCommand {
  slug: string
}

export interface IGetCourseResult extends IGetCourseResponseDto {}

export interface IGetCourseUseCase extends IUseCase<
  IGetCourseCommand,
  IGetCourseResult
> {}

export const IGetCourseUseCase = Symbol('IGetCourseUseCase')
