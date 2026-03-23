import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { ILessonProgress } from 'models'
import { ILessonEntity } from './lesson.entity'
import { IUserEntity } from './user.entity'

export interface ILessonProgressEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, ILessonProgress {
  userId: number
  user: IUserEntity
  lessonId: number
  lesson: ILessonEntity
}

export const ILessonProgressEntity = Symbol('ILessonProgressEntity')
