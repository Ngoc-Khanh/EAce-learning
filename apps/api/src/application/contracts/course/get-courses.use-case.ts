import { IUseCase } from '@eace-learning/lib.common'
import {
  IGetCoursesQueryDto,
  IGetCoursesResponseDto,
} from '@eace-learning/lib.types'

export interface IGetCoursesCommand extends IGetCoursesQueryDto {}

export interface IGetCoursesResult extends IGetCoursesResponseDto {}

export interface IGetCoursesUseCase extends IUseCase<
  IGetCoursesCommand,
  IGetCoursesResult
> {}

export const IGetCoursesUseCase = Symbol('IGetCoursesUseCase')
