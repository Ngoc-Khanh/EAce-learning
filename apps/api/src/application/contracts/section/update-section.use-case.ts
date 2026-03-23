import { IUseCase } from '@eace-learning/lib.common'
import {
  IUpdateSectionBodyDto,
  IUpdateSectionResponseDto,
} from '@eace-learning/lib.types'

export interface IUpdateSectionCommand extends IUpdateSectionBodyDto {
  sectionGlobalId: string
  userGlobalId: string
}

export interface IUpdateSectionResult extends IUpdateSectionResponseDto {}

export interface IUpdateSectionUseCase extends IUseCase<
  IUpdateSectionCommand,
  IUpdateSectionResult
> {}

export const IUpdateSectionUseCase = Symbol('IUpdateSectionUseCase')
