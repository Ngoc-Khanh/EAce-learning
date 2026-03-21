import { IUseCase } from '@eace-learning/lib.common'
import { IGetCategoriesResponseDto } from '@eace-learning/lib.types'

export interface IGetCategoriesCommand {}

export interface IGetCategoriesResult extends IGetCategoriesResponseDto {}

export interface IGetCategoriesUseCase extends IUseCase<
  IGetCategoriesCommand,
  IGetCategoriesResult
> {}

export const IGetCategoriesUseCase = Symbol('IGetCategoriesUseCase')
