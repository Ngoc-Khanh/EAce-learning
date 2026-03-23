import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { IQuestion } from 'models'
import { IAnswerEntity } from './answer.entity'
import { IQuizEntity } from './quiz.entity'

export interface IQuestionEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, IQuestion {
  quizId: number
  quiz?: IQuizEntity
  answers?: IAnswerEntity[]
}

export const IQuestionEntity = Symbol('IQuestionEntity')
