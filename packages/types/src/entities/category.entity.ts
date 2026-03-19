import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { ICategory } from 'models'

export interface ICategoryEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, ICategory {}

export const ICategoryEntity = Symbol('ICategoryEntity')
