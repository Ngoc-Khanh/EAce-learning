import { Inject, Injectable } from '@nestjs/common'
import {
  IGetUnreadCountCommand,
  IGetUnreadCountResult,
  IGetUnreadCountUseCase,
} from 'src/application/contracts/notification'
import { UserNotFoundException } from 'src/domain/exceptions'
import {
  INotificationRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class GetUnreadCountUseCase implements IGetUnreadCountUseCase {
  public constructor(
    @Inject(INotificationRepository)
    private readonly notificationRepository: INotificationRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IGetUnreadCountCommand
  ): Promise<IGetUnreadCountResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const count = await this.notificationRepository.count({
      where: { userId: user.id, read: false },
    })

    return { count }
  }
}
