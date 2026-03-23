export interface ISendEmail {
  to: string
  subject: string
  html: string
}

export interface IEmailService {
  send(email: ISendEmail): Promise<void>
}

export const IEmailService = Symbol('IEmailService')
