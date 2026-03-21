import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { ISection } from 'models'

export interface ISectionEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, ISection {
  courseId: number
}

export const ISectionEntity = Symbol('ISectionEntity')
