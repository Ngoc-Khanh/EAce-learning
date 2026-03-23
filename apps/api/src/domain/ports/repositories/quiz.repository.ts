import {
  IAnswerEntity,
  IQuestionEntity,
  IQuizAttemptEntity,
  IQuizEntity,
} from '@eace-learning/lib.types'
import { Repository } from 'typeorm'

export interface IQuizRepository extends Repository<IQuizEntity> {}

export const IQuizRepository = Symbol('IQuizRepository')

export interface IQuestionRepository extends Repository<IQuestionEntity> {}

export const IQuestionRepository = Symbol('IQuestionRepository')

export interface IAnswerRepository extends Repository<IAnswerEntity> {}

export const IAnswerRepository = Symbol('IAnswerRepository')

export interface IQuizAttemptRepository extends Repository<IQuizAttemptEntity> {}

export const IQuizAttemptRepository = Symbol('IQuizAttemptRepository')
