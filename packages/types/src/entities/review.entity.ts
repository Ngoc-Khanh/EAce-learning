import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { IReview } from 'models'
import { ICourseEntity } from './course.entity'
import { IUserEntity } from './user.entity'

export interface IReviewEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, IReview {
  userId: number
  user: IUserEntity
  courseId: number
  course: ICourseEntity
  repliedById: number | null
  repliedBy: IUserEntity | null
}

export const IReviewEntity = Symbol('IReviewEntity')
