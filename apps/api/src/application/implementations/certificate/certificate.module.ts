import { Global, Module } from '@nestjs/common'
import {
  IGetMyCertificatesUseCase,
  IVerifyCertificateUseCase,
} from 'src/application/contracts/certificate'
import { GetMyCertificatesUseCase } from './get-my-certificates.use-case'
import { VerifyCertificateUseCase } from './verify-certificate.use-case'

@Global()
@Module({
  providers: [
    { provide: IGetMyCertificatesUseCase, useClass: GetMyCertificatesUseCase },
    { provide: IVerifyCertificateUseCase, useClass: VerifyCertificateUseCase },
  ],
  exports: [IGetMyCertificatesUseCase, IVerifyCertificateUseCase],
})
export class CertificateModule {}
