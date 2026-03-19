import {
  IAuditableEntity,
  IBaseEntity,
  IDistributedEntity,
} from '@eace-learning/lib.common/entities'
import { IUser } from 'models'

export interface IUserEntity
  extends IBaseEntity, IDistributedEntity, IAuditableEntity, IUser {}

export const IUserEntity = Symbol('IUserEntity')
