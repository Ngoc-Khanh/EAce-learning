import { Inject, Injectable } from '@nestjs/common'
import {
  IUpdateProfileCommand,
  IUpdateProfileResult,
  IUpdateProfileUseCase,
} from 'src/application/contracts/user'
import { UserNotFoundException } from 'src/domain/exceptions'
import { IUserRepository } from 'src/domain/ports/repositories'

@Injectable()
export class UpdateProfileUseCase implements IUpdateProfileUseCase {
  public constructor(
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IUpdateProfileCommand
  ): Promise<IUpdateProfileResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.globalId,
    })
    if (!user) throw new UserNotFoundException(command.globalId)

    const { globalId, ...updateData } = command
    await this.userRepository.update({ globalId }, updateData)

    return { message: 'Profile updated successfully' }
  }
}
