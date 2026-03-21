import { IEnrollmentEntity } from '@eace-learning/lib.types'
import { Repository } from 'typeorm'

export interface IEnrollmentRepository extends Repository<IEnrollmentEntity> {}

export const IEnrollmentRepository = Symbol('IEnrollmentRepository')
