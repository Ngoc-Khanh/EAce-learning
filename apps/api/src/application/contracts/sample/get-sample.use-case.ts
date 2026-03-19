import { IUseCase } from '@eace-learning/lib.common'
import {
  IGetSampleParamsDto,
  IGetSampleResponseDto,
} from '@eace-learning/lib.types'

export interface IGetSampleCommand extends IGetSampleParamsDto {}

export interface IGetSampleResult extends IGetSampleResponseDto {}

export interface IGetSampleUseCase extends IUseCase<
  IGetSampleCommand,
  IGetSampleResult
> {}

export const IGetSampleUseCase = Symbol('IGetSampleUseCase')
