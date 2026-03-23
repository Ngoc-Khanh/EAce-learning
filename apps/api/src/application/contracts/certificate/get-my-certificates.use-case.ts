import { IUseCase } from '@eace-learning/lib.common'
import { IGetMyCertificatesResponseDto } from '@eace-learning/lib.types'

export interface IGetMyCertificatesCommand {
  userGlobalId: string
}

export interface IGetMyCertificatesResult extends IGetMyCertificatesResponseDto {}

export interface IGetMyCertificatesUseCase extends IUseCase<
  IGetMyCertificatesCommand,
  IGetMyCertificatesResult
> {}

export const IGetMyCertificatesUseCase = Symbol('IGetMyCertificatesUseCase')
