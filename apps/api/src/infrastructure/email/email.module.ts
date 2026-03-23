import { Global, Module } from '@nestjs/common'
import { IEmailService } from 'src/domain/ports/email'
import { EmailService } from './email.service'

@Global()
@Module({
  providers: [{ provide: IEmailService, useClass: EmailService }],
  exports: [IEmailService],
})
export class EmailModule {}
