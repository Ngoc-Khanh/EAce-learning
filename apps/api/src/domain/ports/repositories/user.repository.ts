import { IUserEntity } from '@eace-learning/lib.types'
import { Repository } from 'typeorm'

export interface IUserRepository extends Repository<IUserEntity> {}

export const IUserRepository = Symbol('IUserRepository')
