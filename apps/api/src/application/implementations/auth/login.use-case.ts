import { UserStatuses } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import * as argon2 from 'argon2'
import {
  ILoginCommand,
  ILoginResult,
  ILoginUseCase,
} from 'src/application/contracts/auth'
import {
  InvalidCredentialsException,
  UserBannedException,
} from 'src/domain/exceptions'
import { IUserRepository } from 'src/domain/ports/repositories'

@Injectable()
export class LoginUseCase implements ILoginUseCase {
  public constructor(
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
    private readonly jwtService: JwtService
  ) {}

  public async handle(command: ILoginCommand): Promise<ILoginResult> {
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(command.account)
    const user = await this.userRepository.findOneBy(
      isEmail ? { email: command.account } : { username: command.account }
    )
    if (!user) throw new InvalidCredentialsException()

    const isPasswordValid = await argon2.verify(user.password, command.password)
    if (!isPasswordValid) throw new InvalidCredentialsException()

    // Block banned/inactive users from logging in
    if (
      user.status === UserStatuses.BANNED ||
      user.status === UserStatuses.INACTIVE
    ) {
      throw new UserBannedException()
    }

    const payload = {
      sub: user.globalId,
      email: user.email,
      role: user.role,
    }

    const accessToken = this.jwtService.sign(payload)
    const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' })

    return {
      accessToken,
      refreshToken,
      user: {
        globalId: user.globalId,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    }
  }
}
