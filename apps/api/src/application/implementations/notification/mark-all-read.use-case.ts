import { Inject, Injectable } from '@nestjs/common'
import {
  IMarkAllReadCommand,
  IMarkAllReadResult,
  IMarkAllReadUseCase,
} from 'src/application/contracts/notification'
import { UserNotFoundException } from 'src/domain/exceptions'
import {
  INotificationRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class MarkAllReadUseCase implements IMarkAllReadUseCase {
  public constructor(
    @Inject(INotificationRepository)
    private readonly notificationRepository: INotificationRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IMarkAllReadCommand
  ): Promise<IMarkAllReadResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const result = await this.notificationRepository.update(
      { userId: user.id, read: false },
      { read: true, readAt: new Date() }
    )

    return {
      message: 'All notifications marked as read',
      count: result.affected ?? 0,
    }
  }
}
