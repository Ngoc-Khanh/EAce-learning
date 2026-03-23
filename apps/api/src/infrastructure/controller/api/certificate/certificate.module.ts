import { Global, Module } from '@nestjs/common'
import { CertificateController } from './certificate.controller'

@Global()
@Module({
  controllers: [CertificateController],
})
export class CertificateModule {}
