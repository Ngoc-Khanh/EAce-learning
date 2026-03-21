import { IUseCase } from '@eace-learning/lib.common'
import {
  ICreateCategoryBodyDto,
  ICreateCategoryResponseDto,
} from '@eace-learning/lib.types'

export interface ICreateCategoryCommand extends ICreateCategoryBodyDto {}

export interface ICreateCategoryResult extends ICreateCategoryResponseDto {}

export interface ICreateCategoryUseCase extends IUseCase<
  ICreateCategoryCommand,
  ICreateCategoryResult
> {}

export const ICreateCategoryUseCase = Symbol('ICreateCategoryUseCase')
