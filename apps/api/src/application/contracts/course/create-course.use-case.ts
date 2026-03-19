import { IUseCase } from '@eace-learning/lib.common'
import {
  ICreateCourseParamsDto,
  ICreateCourseResponseDto,
} from '@eace-learning/lib.types'

export interface ICreateCourseCommand extends ICreateCourseParamsDto {
  instructorGlobalId: string
}

export interface ICreateCourseResult extends ICreateCourseResponseDto {}

export interface ICreateCourseUseCase extends IUseCase<
  ICreateCourseCommand,
  ICreateCourseResult
> {}

export const ICreateCourseUseCase = Symbol('ICreateCourseUseCase')
