import {
  IPaginationQueryDto,
  IPaginationResponseDto,
} from '@eace-learning/lib.common/dto'
import { INotificationEntity } from 'entities'

export interface IGetNotificationsQueryDto extends IPaginationQueryDto {}

export interface IGetNotificationsResponseDto extends IPaginationResponseDto {
  notifications: Omit<
    INotificationEntity,
    'id' | 'user' | 'userId' | 'updatedAt'
  >[]
}
