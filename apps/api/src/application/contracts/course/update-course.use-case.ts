import { IUseCase } from '@eace-learning/lib.common'
import {
  IUpdateCourseBodyDto,
  IUpdateCourseResponseDto,
} from '@eace-learning/lib.types'

export interface IUpdateCourseCommand extends IUpdateCourseBodyDto {
  slug: string
  userGlobalId: string
}

export interface IUpdateCourseResult extends IUpdateCourseResponseDto {}

export interface IUpdateCourseUseCase extends IUseCase<
  IUpdateCourseCommand,
  IUpdateCourseResult
> {}

export const IUpdateCourseUseCase = Symbol('IUpdateCourseUseCase')
