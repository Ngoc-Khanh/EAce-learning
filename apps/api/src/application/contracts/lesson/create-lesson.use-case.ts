import { IUseCase } from '@eace-learning/lib.common'
import {
  ICreateLessonBodyDto,
  ICreateLessonResponseDto,
} from '@eace-learning/lib.types'

export interface ICreateLessonCommand extends ICreateLessonBodyDto {
  instructorGlobalId: string
}

export interface ICreateLessonResult extends ICreateLessonResponseDto {}

export interface ICreateLessonUseCase extends IUseCase<
  ICreateLessonCommand,
  ICreateLessonResult
> {}

export const ICreateLessonUseCase = Symbol('ICreateLessonUseCase')
