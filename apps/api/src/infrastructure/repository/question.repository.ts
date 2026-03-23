import { IQuestionEntity } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { InjectEntityManager } from '@nestjs/typeorm'
import { IQuestionRepository } from 'src/domain/ports/repositories'
import { EntityManager, EntitySchema, Repository } from 'typeorm'

@Injectable()
export class QuestionRepository
  extends Repository<IQuestionEntity>
  implements IQuestionRepository
{
  public constructor(
    @Inject(IQuestionEntity)
    target: EntitySchema<IQuestionEntity>,
    @InjectEntityManager()
    manager: EntityManager
  ) {
    super(target, manager)
  }
}
