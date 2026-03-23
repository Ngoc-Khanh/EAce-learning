import { IUseCase } from '@eace-learning/lib.common'
import { IDeleteSectionResponseDto } from '@eace-learning/lib.types'

export interface IDeleteSectionCommand {
  sectionGlobalId: string
  userGlobalId: string
}

export interface IDeleteSectionResult extends IDeleteSectionResponseDto {}

export interface IDeleteSectionUseCase extends IUseCase<
  IDeleteSectionCommand,
  IDeleteSectionResult
> {}

export const IDeleteSectionUseCase = Symbol('IDeleteSectionUseCase')
