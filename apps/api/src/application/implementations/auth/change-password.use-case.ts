import { Inject, Injectable } from '@nestjs/common'
import * as argon2 from 'argon2'
import {
  IChangePasswordCommand,
  IChangePasswordResult,
  IChangePasswordUseCase,
} from 'src/application/contracts/auth'
import {
  IncorrectPasswordException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import { IUserRepository } from 'src/domain/ports/repositories'

@Injectable()
export class ChangePasswordUseCase implements IChangePasswordUseCase {
  public constructor(
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IChangePasswordCommand
  ): Promise<IChangePasswordResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    // Verify current password
    const isValid = await argon2.verify(user.password, command.currentPassword)
    if (!isValid) throw new IncorrectPasswordException()

    // Hash and save new password
    await this.userRepository.update(
      { id: user.id },
      { password: await argon2.hash(command.newPassword) }
    )

    return { message: 'Password changed successfully' }
  }
}
