import { IUseCase } from '@eace-learning/lib.common'
import { IDeleteCategoryResponseDto } from '@eace-learning/lib.types'

export interface IDeleteCategoryCommand {
  globalId: string
}

export interface IDeleteCategoryResult extends IDeleteCategoryResponseDto {}

export interface IDeleteCategoryUseCase extends IUseCase<
  IDeleteCategoryCommand,
  IDeleteCategoryResult
> {}

export const IDeleteCategoryUseCase = Symbol('IDeleteCategoryUseCase')
