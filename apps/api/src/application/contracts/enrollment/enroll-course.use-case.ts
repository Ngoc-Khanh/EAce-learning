import { IUseCase } from '@eace-learning/lib.common'
import {
  IEnrollCourseBodyDto,
  IEnrollCourseResponseDto,
} from '@eace-learning/lib.types'

export interface IEnrollCourseCommand extends IEnrollCourseBodyDto {
  userGlobalId: string
}

export interface IEnrollCourseResult extends IEnrollCourseResponseDto {}

export interface IEnrollCourseUseCase extends IUseCase<
  IEnrollCourseCommand,
  IEnrollCourseResult
> {}

export const IEnrollCourseUseCase = Symbol('IEnrollCourseUseCase')
