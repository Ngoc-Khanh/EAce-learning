import { IUseCase } from '@eace-learning/lib.common'
import {
  ICompleteLessonBodyDto,
  ICompleteLessonResponseDto,
} from '@eace-learning/lib.types'

export interface ICompleteLessonCommand extends ICompleteLessonBodyDto {
  userGlobalId: string
}

export interface ICompleteLessonResult extends ICompleteLessonResponseDto {}

export interface ICompleteLessonUseCase extends IUseCase<
  ICompleteLessonCommand,
  ICompleteLessonResult
> {}

export const ICompleteLessonUseCase = Symbol('ICompleteLessonUseCase')
