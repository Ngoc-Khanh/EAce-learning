import { Inject, Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import {
  IForgotPasswordCommand,
  IForgotPasswordResult,
  IForgotPasswordUseCase,
} from 'src/application/contracts/auth'
import { IConfig } from 'src/domain/ports/config'
import { IEmailService } from 'src/domain/ports/email'
import { IUserRepository } from 'src/domain/ports/repositories'

@Injectable()
export class ForgotPasswordUseCase implements IForgotPasswordUseCase {
  public constructor(
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
    @Inject(IEmailService)
    private readonly emailService: IEmailService,
    @Inject(IConfig)
    private readonly config: IConfig,
    private readonly jwtService: JwtService
  ) {}

  public async handle(
    command: IForgotPasswordCommand
  ): Promise<IForgotPasswordResult> {
    const user = await this.userRepository.findOneBy({
      email: command.email,
    })

    // Luôn trả thành công (không leak user tồn tại hay không)
    if (!user)
      return { message: 'If the email exists, a reset link has been sent' }

    // Tạo reset token (JWT ngắn hạn — 15 phút)
    const resetToken = this.jwtService.sign(
      { sub: user.globalId, type: 'password-reset' },
      { expiresIn: '15m' }
    )

    const resetUrl = `${this.config.app.frontendUrl}/forgot-password/reset?token=${resetToken}`

    await this.emailService.send({
      to: user.email,
      subject: 'EAce Learning — Đặt lại mật khẩu',
      html: `
        <h2>Xin chào ${user.firstName} ${user.lastName},</h2>
        <p>Bạn đã yêu cầu đặt lại mật khẩu. Click vào link bên dưới (có hiệu lực 15 phút):</p>
        <p><a href="${resetUrl}" style="display:inline-block;padding:12px 24px;background:#2563eb;color:#fff;border-radius:8px;text-decoration:none;">Đặt lại mật khẩu</a></p>
        <p>Nếu bạn không yêu cầu, hãy bỏ qua email này.</p>
        <p>— EAce Learning</p>
      `,
    })

    return { message: 'If the email exists, a reset link has been sent' }
  }
}
