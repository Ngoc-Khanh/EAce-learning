import { IReviewEntity } from '@eace-learning/lib.types'
import { Repository } from 'typeorm'

export interface IReviewRepository extends Repository<IReviewEntity> {}

export const IReviewRepository = Symbol('IReviewRepository')
