import { IUseCase } from '@eace-learning/lib.common'
import {
  IReorderLessonsBodyDto,
  IReorderLessonsResponseDto,
} from '@eace-learning/lib.types'

export interface IReorderLessonsCommand extends IReorderLessonsBodyDto {
  userGlobalId: string
}

export interface IReorderLessonsResult extends IReorderLessonsResponseDto {}

export interface IReorderLessonsUseCase extends IUseCase<
  IReorderLessonsCommand,
  IReorderLessonsResult
> {}

export const IReorderLessonsUseCase = Symbol('IReorderLessonsUseCase')
