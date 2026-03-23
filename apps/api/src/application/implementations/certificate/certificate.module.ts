import { Global, Module } from '@nestjs/common'
import {
  IDownloadCertificateUseCase,
  IGetMyCertificatesUseCase,
  IVerifyCertificateUseCase,
} from 'src/application/contracts/certificate'
import { DownloadCertificateUseCase } from './download-certificate.use-case'
import { GetMyCertificatesUseCase } from './get-my-certificates.use-case'
import { VerifyCertificateUseCase } from './verify-certificate.use-case'

@Global()
@Module({
  providers: [
    { provide: IGetMyCertificatesUseCase, useClass: GetMyCertificatesUseCase },
    { provide: IVerifyCertificateUseCase, useClass: VerifyCertificateUseCase },
    {
      provide: IDownloadCertificateUseCase,
      useClass: DownloadCertificateUseCase,
    },
  ],
  exports: [
    IGetMyCertificatesUseCase,
    IVerifyCertificateUseCase,
    IDownloadCertificateUseCase,
  ],
})
export class CertificateModule {}
