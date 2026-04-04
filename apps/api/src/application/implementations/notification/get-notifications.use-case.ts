import { PaginationMetaDto } from '@eace-learning/lib.common/dto'
import { Inject, Injectable } from '@nestjs/common'
import {
  IGetNotificationsCommand,
  IGetNotificationsResult,
  IGetNotificationsUseCase,
} from 'src/application/contracts/notification'
import { UserNotFoundException } from 'src/domain/exceptions'
import {
  INotificationRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class GetNotificationsUseCase implements IGetNotificationsUseCase {
  public constructor(
    @Inject(INotificationRepository)
    private readonly notificationRepository: INotificationRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IGetNotificationsCommand
  ): Promise<IGetNotificationsResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const page = Math.max(command.page ?? 1, 1)
    const limit = Math.min(Math.max(command.limit ?? 20, 1), 100)

    const [notifications, total] =
      await this.notificationRepository.findAndCount({
        where: { userId: user.id },
        order: { createdAt: 'DESC' },
        skip: (page - 1) * limit,
        take: limit,
      })

    return {
      notifications: notifications.map((n) => ({
        globalId: n.globalId,
        title: n.title,
        message: n.message,
        type: n.type,
        link: n.link,
        read: n.read,
        readAt: n.readAt,
        createdAt: n.createdAt,
      })),
      meta: new PaginationMetaDto(page, limit, total),
    }
  }
}
