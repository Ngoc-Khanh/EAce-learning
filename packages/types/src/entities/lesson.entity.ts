import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { ILesson } from 'models'
import { ISectionEntity } from './section.entity'

export interface ILessonEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, ILesson {
  sectionId: number
  section?: ISectionEntity
}

export const ILessonEntity = Symbol('ILessonEntity')
