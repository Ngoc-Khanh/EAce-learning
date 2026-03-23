import { IUseCase } from '@eace-learning/lib.common'

export interface IDownloadCertificateCommand {
  code: string
}

export interface IDownloadCertificateResult {
  pdfBuffer: Buffer
  fileName: string
}

export interface IDownloadCertificateUseCase extends IUseCase<
  IDownloadCertificateCommand,
  IDownloadCertificateResult
> {}

export const IDownloadCertificateUseCase = Symbol('IDownloadCertificateUseCase')
