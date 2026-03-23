import { IAnswerEntity } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { InjectEntityManager } from '@nestjs/typeorm'
import { IAnswerRepository } from 'src/domain/ports/repositories'
import { EntityManager, EntitySchema, Repository } from 'typeorm'

@Injectable()
export class AnswerRepository
  extends Repository<IAnswerEntity>
  implements IAnswerRepository
{
  public constructor(
    @Inject(IAnswerEntity)
    target: EntitySchema<IAnswerEntity>,
    @InjectEntityManager()
    manager: EntityManager
  ) {
    super(target, manager)
  }
}
