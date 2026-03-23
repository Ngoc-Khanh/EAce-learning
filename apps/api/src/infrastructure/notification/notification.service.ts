import { Inject, Injectable } from '@nestjs/common'
import { randomUUID } from 'crypto'
import {
  ICreateNotification,
  INotificationService,
} from 'src/domain/ports/notification'
import { INotificationRepository } from 'src/domain/ports/repositories'
import { NotificationGateway } from './notification.gateway'

@Injectable()
export class NotificationService implements INotificationService {
  public constructor(
    @Inject(INotificationRepository)
    private readonly notificationRepository: INotificationRepository,
    private readonly notificationGateway: NotificationGateway
  ) {}

  public async create(notification: ICreateNotification): Promise<void> {
    const notificationRepo = await this.notificationRepository.save({
      globalId: randomUUID(),
      userId: notification.userId,
      title: notification.title,
      message: notification.message,
      type: notification.type,
      link: notification.link ?? null,
      read: false,
      readAt: null,
    })

    this.notificationGateway.sendToUser(notification.userGlobalId, {
      globalId: notificationRepo.globalId,
      title: notificationRepo.title,
      message: notificationRepo.message,
      type: notificationRepo.type,
      link: notificationRepo.link,
      read: false,
      readAt: null,
      createdAt: notificationRepo.createdAt,
    })

    const count = await this.notificationRepository.count({
      where: { userId: notification.userId, read: false },
    })
    this.notificationGateway.sendUnreadCount(notification.userGlobalId, count)
  }
}
