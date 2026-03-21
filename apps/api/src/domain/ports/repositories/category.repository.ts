import { ICategoryEntity } from '@eace-learning/lib.types'
import { Repository } from 'typeorm'

export interface ICategoryRepository extends Repository<ICategoryEntity> {}

export const ICategoryRepository = Symbol('ICategoryRepository')
