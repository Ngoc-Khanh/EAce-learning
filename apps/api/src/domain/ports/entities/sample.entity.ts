import { IBaseEntity } from '@eace-learning/lib.common/entities'
import { ISample } from '@eace-learning/lib.types'

export interface ISampleEntity extends IBaseEntity, ISample {}

export const ISampleEntity = Symbol('ISampleEntity')
