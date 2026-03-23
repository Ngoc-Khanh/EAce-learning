import { NotificationTypes } from '@eace-learning/lib.types'

export interface ICreateNotification {
  userGlobalId: string
  userId: number
  title: string
  message: string
  type: NotificationTypes
  link?: string | null
}

export interface INotificationService {
  create(notification: ICreateNotification): Promise<void>
}

export const INotificationService = Symbol('INotificationService')
