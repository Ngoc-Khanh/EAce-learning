import { ICertificateEntity } from '@eace-learning/lib.types'
import { Repository } from 'typeorm'

export interface ICertificateRepository extends Repository<ICertificateEntity> {}

export const ICertificateRepository = Symbol('ICertificateRepository')
