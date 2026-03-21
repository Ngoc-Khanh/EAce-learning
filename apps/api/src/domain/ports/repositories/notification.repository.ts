import { INotificationEntity } from '@eace-learning/lib.types'
import { Repository } from 'typeorm'

export interface INotificationRepository extends Repository<INotificationEntity> {}

export const INotificationRepository = Symbol('INotificationRepository')
