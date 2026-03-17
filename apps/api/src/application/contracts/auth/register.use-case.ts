import { IUseCase } from '@eace-learning/lib.common'
import {
  IRegisterParamsDto,
  IRegisterResponseDto,
} from '@eace-learning/lib.types'

export interface IRegisterCommand extends IRegisterParamsDto {}

export interface IRegisterResult extends IRegisterResponseDto {}

export interface IRegisterUseCase extends IUseCase<
  IRegisterCommand,
  IRegisterResult
> {}

export const IRegisterUseCase = Symbol('IRegisterUseCase')
