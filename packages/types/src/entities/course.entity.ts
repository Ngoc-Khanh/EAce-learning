import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { ICourse } from 'models'
import { ICategoryEntity } from './category.entity'
import { IUserEntity } from './user.entity'

export interface ICourseEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, ICourse {
  category?: ICategoryEntity
  instructor?: IUserEntity
}

export const ICourseEntity = Symbol('ICourseEntity')
