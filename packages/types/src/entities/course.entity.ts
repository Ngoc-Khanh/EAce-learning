import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { ICourse } from 'models'

export interface ICourseEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, ICourse {}

export const ICourseEntity = Symbol('ICourseEntity')
