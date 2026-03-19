import { ISampleEntity } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { InjectEntityManager } from '@nestjs/typeorm'
import { ISampleRepository } from 'src/domain/ports/repositories'
import { EntityManager, EntitySchema, Repository } from 'typeorm'

@Injectable()
export class SampleRepository
  extends Repository<ISampleEntity>
  implements ISampleRepository
{
  public constructor(
    @Inject(ISampleEntity)
    target: EntitySchema<ISampleEntity>,
    @InjectEntityManager()
    manager: EntityManager
  ) {
    super(target, manager)
  }
}
