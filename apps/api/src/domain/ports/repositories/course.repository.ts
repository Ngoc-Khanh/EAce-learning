import { ICourseEntity } from '@eace-learning/lib.types'
import { Repository } from 'typeorm'

export interface ICourseRepository extends Repository<ICourseEntity> {}

export const ICourseRepository = Symbol('ICourseRepository')
