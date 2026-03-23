import { IUseCase } from '@eace-learning/lib.common'
import { IDeleteLessonResponseDto } from '@eace-learning/lib.types'

export interface IDeleteLessonCommand {
  lessonGlobalId: string
  userGlobalId: string
}

export interface IDeleteLessonResult extends IDeleteLessonResponseDto {}

export interface IDeleteLessonUseCase extends IUseCase<
  IDeleteLessonCommand,
  IDeleteLessonResult
> {}

export const IDeleteLessonUseCase = Symbol('IDeleteLessonUseCase')
