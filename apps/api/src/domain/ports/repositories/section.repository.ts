import { ISectionEntity } from '@eace-learning/lib.types'
import { Repository } from 'typeorm'

export interface ISectionRepository extends Repository<ISectionEntity> {}

export const ISectionRepository = Symbol('ISectionRepository')
