import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { INotification } from 'models'
import { IUserEntity } from './user.entity'

export interface INotificationEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, INotification {
  user: IUserEntity
  userId: number
}

export const INotificationEntity = Symbol('INotificationEntity')
