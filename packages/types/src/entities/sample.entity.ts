import {
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { ISample } from 'models'

export interface ISampleEntity
  extends IBaseEntity, IDistributedEntity, ISample {}

export const ISampleEntity = Symbol('ISampleEntity')
