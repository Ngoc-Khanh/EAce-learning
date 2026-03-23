import { IUseCase } from '@eace-learning/lib.common'
import {
  IUpdateCategoryBodyDto,
  IUpdateCategoryResponseDto,
} from '@eace-learning/lib.types'

export interface IUpdateCategoryCommand extends IUpdateCategoryBodyDto {
  globalId: string
}

export interface IUpdateCategoryResult extends IUpdateCategoryResponseDto {}

export interface IUpdateCategoryUseCase extends IUseCase<
  IUpdateCategoryCommand,
  IUpdateCategoryResult
> {}

export const IUpdateCategoryUseCase = Symbol('IUpdateCategoryUseCase')
