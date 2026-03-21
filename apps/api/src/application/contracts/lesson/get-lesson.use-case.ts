import { IUseCase } from '@eace-learning/lib.common'
import { IGetLessonResponseDto } from '@eace-learning/lib.types'

export interface IGetLessonCommand {
  lessonGlobalId: string
  userGlobalId?: string
}

export interface IGetLessonResult extends IGetLessonResponseDto {}

export interface IGetLessonUseCase extends IUseCase<
  IGetLessonCommand,
  IGetLessonResult
> {}

export const IGetLessonUseCase = Symbol('IGetLessonUseCase')
