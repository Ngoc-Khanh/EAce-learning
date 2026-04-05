import { IUseCase } from '@eace-learning/lib.common'
import { CourseStatuses } from '@eace-learning/lib.types'

export interface IUpdateCourseStatusCommand {
  slug: string
  status: CourseStatuses
  instructorGlobalId: string
}

export interface IUpdateCourseStatusResult {
  message: string
}

export interface IUpdateCourseStatusUseCase extends IUseCase<
  IUpdateCourseStatusCommand,
  IUpdateCourseStatusResult
> {}

export const IUpdateCourseStatusUseCase = Symbol('IUpdateCourseStatusUseCase')
