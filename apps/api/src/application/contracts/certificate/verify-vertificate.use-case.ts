import { IUseCase } from '@eace-learning/lib.common'
import { IVerifyCertificateResponseDto } from '@eace-learning/lib.types'

export interface IVerifyCertificateCommand {
  code: string
}

export interface IVerifyCertificateResult extends IVerifyCertificateResponseDto {}

export interface IVerifyCertificateUseCase extends IUseCase<
  IVerifyCertificateCommand,
  IVerifyCertificateResult
> {}

export const IVerifyCertificateUseCase = Symbol('IVerifyCertificateUseCase')
