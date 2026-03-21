import { IUseCase } from '@eace-learning/lib.common'
import { IGetCourseProgressResponseDto } from '@eace-learning/lib.types'

export interface IGetCourseProgressCommand {
  courseGlobalId: string
  userGlobalId: string
}

export interface IGetCourseProgressResult extends IGetCourseProgressResponseDto {}

export interface IGetCourseProgressUseCase extends IUseCase<
  IGetCourseProgressCommand,
  IGetCourseProgressResult
> {}

export const IGetCourseProgressUseCase = Symbol('IGetCourseProgressUseCase')
