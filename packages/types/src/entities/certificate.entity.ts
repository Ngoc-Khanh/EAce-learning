import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { ICertificate } from 'models'
import { ICourseEntity } from './course.entity'
import { IUserEntity } from './user.entity'

export interface ICertificateEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, ICertificate {
  user: IUserEntity
  userId: number
  course: ICourseEntity
  courseId: number
}

export const ICertificateEntity = Symbol('ICertificateEntity')
