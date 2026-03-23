import { IQuizAttemptEntity } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { InjectEntityManager } from '@nestjs/typeorm'
import { IQuizAttemptRepository } from 'src/domain/ports/repositories'
import { EntityManager, EntitySchema, Repository } from 'typeorm'

@Injectable()
export class QuizAttemptRepository
  extends Repository<IQuizAttemptEntity>
  implements IQuizAttemptRepository
{
  public constructor(
    @Inject(IQuizAttemptEntity)
    target: EntitySchema<IQuizAttemptEntity>,
    @InjectEntityManager()
    manager: EntityManager
  ) {
    super(target, manager)
  }
}
