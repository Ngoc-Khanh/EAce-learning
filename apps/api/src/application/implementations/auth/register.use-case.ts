import { Inject, Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import * as argon2 from 'argon2'
import { randomUUID } from 'crypto'
import {
  IRegisterCommand,
  IRegisterResult,
  IRegisterUseCase,
} from 'src/application/contracts/auth'
import { UserAlreadyExistsException } from 'src/domain/exceptions'
import { IUserRepository } from 'src/domain/ports/repositories'

@Injectable()
export class RegisterUseCase implements IRegisterUseCase {
  public constructor(
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
    private readonly jwtService: JwtService
  ) {}

  public async handle(command: IRegisterCommand): Promise<IRegisterResult> {
    const existing = await this.userRepository.findOneBy({
      email: command.email,
    })
    if (existing) throw new UserAlreadyExistsException(command.email)

    const hashedPassword = await argon2.hash(command.password)

    const user = await this.userRepository.save({
      globalId: randomUUID(),
      username: command.username,
      email: command.email,
      password: hashedPassword,
      firstName: command.firstName,
      lastName: command.lastName,
      avatar: null,
    })

    const accessToken = this.jwtService.sign({
      sub: user.globalId,
      email: user.email,
      role: user.role,
    })

    return { accessToken }
  }
}
