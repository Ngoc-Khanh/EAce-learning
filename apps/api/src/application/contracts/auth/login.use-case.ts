import { IUseCase } from '@eace-learning/lib.common'
import { ILoginBodysDto, ILoginResponseDto } from '@eace-learning/lib.types'

export interface ILoginCommand extends ILoginBodysDto {}

export interface ILoginResult extends ILoginResponseDto {}

export interface ILoginUseCase extends IUseCase<ILoginCommand, ILoginResult> {}

export const ILoginUseCase = Symbol('ILoginUseCase')
