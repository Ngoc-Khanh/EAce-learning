import { IUseCase } from '@eace-learning/lib.common'
import {
  IUpdateLessonBodyDto,
  IUpdateLessonResponseDto,
} from '@eace-learning/lib.types'

export interface IUpdateLessonCommand extends IUpdateLessonBodyDto {
  lessonGlobalId: string
  userGlobalId: string
}

export interface IUpdateLessonResult extends IUpdateLessonResponseDto {}

export interface IUpdateLessonUseCase extends IUseCase<
  IUpdateLessonCommand,
  IUpdateLessonResult
> {}

export const IUpdateLessonUseCase = Symbol('IUpdateLessonUseCase')
