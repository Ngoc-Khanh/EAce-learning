import { ISampleEntity } from '@eace-learning/lib.types'
import { Repository } from 'typeorm'

export interface ISampleRepository extends Repository<ISampleEntity> {}

export const ISampleRepository = Symbol('ISampleRepository')
