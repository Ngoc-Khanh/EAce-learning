import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { ISection } from 'models'
import { ILessonEntity } from './lesson.entity'

export interface ISectionEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, ISection {
  courseId: number
  lessons?: ILessonEntity[]
}

export const ISectionEntity = Symbol('ISectionEntity')
