import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { IPayment } from 'models'
import { ICourseEntity } from './course.entity'
import { IUserEntity } from './user.entity'

export interface IPaymentEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, IPayment {
  userId: number
  user: IUserEntity
  courseId: number
  course: ICourseEntity
}

export const IPaymentEntity = Symbol('IPaymentEntity')
