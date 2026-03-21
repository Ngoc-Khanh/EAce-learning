import { ILessonEntity } from '@eace-learning/lib.types'
import { Repository } from 'typeorm'

export interface ILessonRepository extends Repository<ILessonEntity> {}

export const ILessonRepository = Symbol('ILessonRepository')
