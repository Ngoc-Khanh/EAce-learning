import { IPaymentEntity } from '@eace-learning/lib.types'
import { Repository } from 'typeorm'

export interface IPaymentRepository extends Repository<IPaymentEntity> {}

export const IPaymentRepository = Symbol('IPaymentRepository')
