import { IUseCase } from '@eace-learning/lib.common'
import {
  ICreateCategoryParamsDto,
  ICreateCategoryResponseDto,
} from '@eace-learning/lib.types'

export interface ICreateCategoryCommand extends ICreateCategoryParamsDto {}

export interface ICreateCategoryResult extends ICreateCategoryResponseDto {}

export interface ICreateCategoryUseCase extends IUseCase<
  ICreateCategoryCommand,
  ICreateCategoryResult
> {}

export const ICreateCategoryUseCase = Symbol('ICreateCategoryUseCase')
