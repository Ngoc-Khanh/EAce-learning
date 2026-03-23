import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { IQuiz } from 'models'
import { IQuestionEntity } from './question.entity'
import { ISectionEntity } from './section.entity'

export interface IQuizEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, IQuiz {
  sectionId: number
  section?: ISectionEntity
  questions?: IQuestionEntity[]
}

export const IQuizEntity = Symbol('IQuizEntity')
