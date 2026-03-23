import { Inject, Injectable } from '@nestjs/common'
import {
  IMarkReadCommand,
  IMarkReadResult,
  IMarkReadUseCase,
} from 'src/application/contracts/notification'
import {
  NotificationNotFoundException,
  UserNotFoundException,
} from 'src/domain/exceptions'
import {
  INotificationRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class MarkReadUseCase implements IMarkReadUseCase {
  public constructor(
    @Inject(INotificationRepository)
    private readonly notificationRepository: INotificationRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(command: IMarkReadCommand): Promise<IMarkReadResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const notification = await this.notificationRepository.findOneBy({
      globalId: command.notificationGlobalId,
      userId: user.id,
    })
    if (!notification)
      throw new NotificationNotFoundException(command.notificationGlobalId)

    await this.notificationRepository.update(
      { id: notification.id },
      { read: true, readAt: new Date() }
    )

    return { message: 'Notification marked as read' }
  }
}
