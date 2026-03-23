import { Inject, Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import * as argon2 from 'argon2'
import {
  IResetPasswordCommand,
  IResetPasswordResult,
  IResetPasswordUseCase,
} from 'src/application/contracts/auth'
import {
  InvalidResetTokenException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import { IUserRepository } from 'src/domain/ports/repositories'

@Injectable()
export class ResetPasswordUseCase implements IResetPasswordUseCase {
  public constructor(
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
    private readonly jwtService: JwtService
  ) {}

  public async handle(
    command: IResetPasswordCommand
  ): Promise<IResetPasswordResult> {
    // Verify reset token
    let payload: { sub: string; type: string }
    try {
      payload = this.jwtService.verify(command.token)
    } catch {
      throw new InvalidResetTokenException()
    }

    if (payload.type !== 'password-reset')
      throw new InvalidResetTokenException()

    const user = await this.userRepository.findOneBy({
      globalId: payload.sub,
    })
    if (!user) throw new UserNotFoundException(payload.sub)

    const hashedPassword = await argon2.hash(command.newPassword)
    await this.userRepository.update(
      { id: user.id },
      { password: hashedPassword }
    )

    return { message: 'Password reset successfully' }
  }
}
