import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { IEnrollment } from 'models'
import { ICourseEntity } from './course.entity'
import { IUserEntity } from './user.entity'

export interface IEnrollmentEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, IEnrollment {
  userId: number
  user: IUserEntity
  courseId: number
  course: ICourseEntity
}

export const IEnrollmentEntity = Symbol('IEnrollmentEntity')
