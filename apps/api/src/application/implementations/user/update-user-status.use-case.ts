import { Inject, Injectable } from '@nestjs/common'
import {
  IUpdateUserStatusCommand,
  IUpdateUserStatusResult,
  IUpdateUserStatusUseCase,
} from 'src/application/contracts/user'
import { UserNotFoundException } from 'src/domain/exceptions'
import { IUserRepository } from 'src/domain/ports/repositories'

@Injectable()
export class UpdateUserStatusUseCase implements IUpdateUserStatusUseCase {
  public constructor(
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
  ) {}

  public async handle(
    command: IUpdateUserStatusCommand,
  ): Promise<IUpdateUserStatusResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.globalId,
    })
    if (!user) throw new UserNotFoundException(command.globalId)

    user.status = command.status
    await this.userRepository.save(user)

    return { message: 'User status updated successfully' }
  }
}
