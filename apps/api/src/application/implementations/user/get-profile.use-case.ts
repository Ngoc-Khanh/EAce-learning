import { Inject, Injectable } from '@nestjs/common'
import {
  IGetProfileCommand,
  IGetProfileResult,
  IGetProfileUseCase,
} from 'src/application/contracts/user'
import { UserNotFoundException } from 'src/domain/exceptions'
import { IUserRepository } from 'src/domain/ports/repositories'

@Injectable()
export class GetProfileUseCase implements IGetProfileUseCase {
  public constructor(
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(command: IGetProfileCommand): Promise<IGetProfileResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.globalId,
    })
    if (!user) throw new UserNotFoundException(command.globalId)

    const { id, password, ...profile } = user

    return { user: profile }
  }
}
