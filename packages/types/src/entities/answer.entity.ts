import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { IAnswer } from 'models'
import { IQuestionEntity } from './question.entity'

export interface IAnswerEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, IAnswer {
  questionId: number
  question?: IQuestionEntity
}

export const IAnswerEntity = Symbol('IAnswerEntity')
