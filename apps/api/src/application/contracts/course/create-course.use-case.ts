import { IUseCase } from '@eace-learning/lib.common'
import {
  ICreateCourseBodyDto,
  ICreateCourseResponseDto,
} from '@eace-learning/lib.types'

export interface ICreateCourseCommand extends ICreateCourseBodyDto {
  instructorGlobalId: string
}

export interface ICreateCourseResult extends ICreateCourseResponseDto {}

export interface ICreateCourseUseCase extends IUseCase<
  ICreateCourseCommand,
  ICreateCourseResult
> {}

export const ICreateCourseUseCase = Symbol('ICreateCourseUseCase')
