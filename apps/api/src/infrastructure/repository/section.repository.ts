import { ISectionEntity } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { InjectEntityManager } from '@nestjs/typeorm'
import { ISectionRepository } from 'src/domain/ports/repositories'
import { EntityManager, EntitySchema, Repository } from 'typeorm'

@Injectable()
export class SectionRepository
  extends Repository<ISectionEntity>
  implements ISectionRepository
{
  public constructor(
    @Inject(ISectionEntity)
    target: EntitySchema<ISectionEntity>,
    @InjectEntityManager()
    manager: EntityManager
  ) {
    super(target, manager)
  }
}
