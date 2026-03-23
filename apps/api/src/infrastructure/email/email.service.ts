import { Inject, Injectable } from '@nestjs/common'
import * as nodemailer from 'nodemailer'
import { IConfig } from 'src/domain/ports/config'
import { IEmailService, ISendEmail } from 'src/domain/ports/email'

@Injectable()
export class EmailService implements IEmailService {
  private transporter: nodemailer.Transporter

  public constructor(
    @Inject(IConfig)
    private readonly config: IConfig
  ) {
    this.transporter = nodemailer.createTransport({
      host: this.config.smtp.host,
      port: this.config.smtp.port,
      secure: this.config.smtp.port === 465,
      auth: {
        user: this.config.smtp.user,
        pass: this.config.smtp.pass,
      },
    })
  }

  public async send(email: ISendEmail): Promise<void> {
    await this.transporter.sendMail({
      from: `EAce Learning <${this.config.smtp.user}>`,
      to: email.to,
      subject: email.subject,
      html: email.html,
    })
  }
}
