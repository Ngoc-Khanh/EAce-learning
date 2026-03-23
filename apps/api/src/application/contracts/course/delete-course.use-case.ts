import { IUseCase } from '@eace-learning/lib.common'
import { IDeleteCourseResponseDto } from '@eace-learning/lib.types'

export interface IDeleteCourseCommand {
  slug: string
  userGlobalId: string
}

export interface IDeleteCourseResult extends IDeleteCourseResponseDto {}

export interface IDeleteCourseUseCase extends IUseCase<
  IDeleteCourseCommand,
  IDeleteCourseResult
> {}

export const IDeleteCourseUseCase = Symbol('IDeleteCourseUseCase')
