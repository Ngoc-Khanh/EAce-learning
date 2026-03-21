import { ICategoryEntity } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { InjectEntityManager } from '@nestjs/typeorm'
import { ICategoryRepository } from 'src/domain/ports/repositories'
import { EntityManager, EntitySchema, Repository } from 'typeorm'

@Injectable()
export class CategoryRepository
  extends Repository<ICategoryEntity>
  implements ICategoryRepository
{
  public constructor(
    @Inject(ICategoryEntity)
    target: EntitySchema<ICategoryEntity>,
    @InjectEntityManager()
    manager: EntityManager
  ) {
    super(target, manager)
  }
}
