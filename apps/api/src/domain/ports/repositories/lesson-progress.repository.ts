import { ILessonProgressEntity } from '@eace-learning/lib.types'
import { Repository } from 'typeorm'

export interface ILessonProgressRepository extends Repository<ILessonProgressEntity> {}

export const ILessonProgressRepository = Symbol('ILessonProgressRepository')
