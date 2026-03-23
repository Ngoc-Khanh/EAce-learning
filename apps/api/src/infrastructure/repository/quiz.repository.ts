import { IQuizEntity } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { InjectEntityManager } from '@nestjs/typeorm'
import { IQuizRepository } from 'src/domain/ports/repositories'
import { EntityManager, EntitySchema, Repository } from 'typeorm'

@Injectable()
export class QuizRepository
  extends Repository<IQuizEntity>
  implements IQuizRepository
{
  public constructor(
    @Inject(IQuizEntity)
    target: EntitySchema<IQuizEntity>,
    @InjectEntityManager()
    manager: EntityManager
  ) {
    super(target, manager)
  }
}
