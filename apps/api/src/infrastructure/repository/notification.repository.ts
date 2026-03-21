import { INotificationEntity } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { InjectEntityManager } from '@nestjs/typeorm'
import { INotificationRepository } from 'src/domain/ports/repositories'
import { EntityManager, EntitySchema, Repository } from 'typeorm'

@Injectable()
export class NotificationRepository
  extends Repository<INotificationEntity>
  implements INotificationRepository
{
  public constructor(
    @Inject(INotificationEntity)
    target: EntitySchema<INotificationEntity>,
    @InjectEntityManager()
    manager: EntityManager
  ) {
    super(target, manager)
  }
}
