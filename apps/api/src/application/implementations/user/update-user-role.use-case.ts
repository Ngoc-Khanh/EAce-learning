import { Inject, Injectable } from '@nestjs/common'
import {
  IUpdateUserRoleCommand,
  IUpdateUserRoleResult,
  IUpdateUserRoleUseCase,
} from 'src/application/contracts/user'
import { UserNotFoundException } from 'src/domain/exceptions'
import { IUserRepository } from 'src/domain/ports/repositories'

@Injectable()
export class UpdateUserRoleUseCase implements IUpdateUserRoleUseCase {
  public constructor(
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository,
  ) {}

  public async handle(
    command: IUpdateUserRoleCommand,
  ): Promise<IUpdateUserRoleResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.globalId,
    })
    if (!user) throw new UserNotFoundException(command.globalId)

    user.role = command.role
    await this.userRepository.save(user)

    return { message: 'User role updated successfully' }
  }
}
