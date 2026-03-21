import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { ILesson } from 'models'

export interface ILessonEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, ILesson {
  sectionId: number
}

export const ILessonEntity = Symbol('ILessonEntity')
