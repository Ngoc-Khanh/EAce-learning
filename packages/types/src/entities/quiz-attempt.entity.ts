import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { IQuizAttempt } from 'models'
import { IQuizEntity } from './quiz.entity'
import { IUserEntity } from './user.entity'

export interface IQuizAttemptEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, IQuizAttempt {
  userId: number
  user?: IUserEntity
  quizId: number
  quiz?: IQuizEntity
}

export const IQuizAttemptEntity = Symbol('IQuizAttemptEntity')
