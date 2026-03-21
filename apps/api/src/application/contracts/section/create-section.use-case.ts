import { IUseCase } from '@eace-learning/lib.common'
import {
  ICreateSectionBodyDto,
  ICreateSectionResponseDto,
} from '@eace-learning/lib.types'

export interface ICreateSectionCommand extends ICreateSectionBodyDto {
  instructorGlobalId: string
}

export interface ICreateSectionResult extends ICreateSectionResponseDto {}

export interface ICreateSectionUseCase extends IUseCase<
  ICreateSectionCommand,
  ICreateSectionResult
> {}

export const ICreateSectionUseCase = Symbol('ICreateSectionUseCase')
