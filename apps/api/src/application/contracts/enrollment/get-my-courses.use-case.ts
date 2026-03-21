import { IUseCase } from '@eace-learning/lib.common'
import { IGetMyCoursesResponseDto } from '@eace-learning/lib.types'

export interface IGetMyCoursesCommand {
  userGlobalId: string
}

export interface IGetMyCoursesResult extends IGetMyCoursesResponseDto {}

export interface IGetMyCoursesUseCase extends IUseCase<
  IGetMyCoursesCommand,
  IGetMyCoursesResult
> {}

export const IGetMyCoursesUseCase = Symbol('IGetMyCoursesUseCase')
