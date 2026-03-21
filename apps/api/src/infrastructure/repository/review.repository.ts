import { IReviewEntity } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { InjectEntityManager } from '@nestjs/typeorm'
import { IReviewRepository } from 'src/domain/ports/repositories'
import { EntityManager, EntitySchema, Repository } from 'typeorm'

@Injectable()
export class ReviewRepository
  extends Repository<IReviewEntity>
  implements IReviewRepository
{
  public constructor(
    @Inject(IReviewEntity)
    target: EntitySchema<IReviewEntity>,
    @InjectEntityManager()
    manager: EntityManager
  ) {
    super(target, manager)
  }
}
