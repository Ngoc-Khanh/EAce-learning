import { IUseCase } from '@eace-learning/lib.common'
import { ILoginParamsDto, ILoginResponseDto } from '@eace-learning/lib.types'

export interface ILoginCommand extends ILoginParamsDto {}

export interface ILoginResult extends ILoginResponseDto {}

export interface ILoginUseCase extends IUseCase<ILoginCommand, ILoginResult> {}

export const ILoginUseCase = Symbol('ILoginUseCase')
