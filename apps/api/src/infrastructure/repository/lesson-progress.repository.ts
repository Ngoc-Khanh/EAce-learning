import { ILessonProgressEntity } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { InjectEntityManager } from '@nestjs/typeorm'
import { ILessonProgressRepository } from 'src/domain/ports/repositories'
import { EntityManager, EntitySchema, Repository } from 'typeorm'

@Injectable()
export class LessonProgressRepository
  extends Repository<ILessonProgressEntity>
  implements ILessonProgressRepository
{
  public constructor(
    @Inject(ILessonProgressEntity)
    target: EntitySchema<ILessonProgressEntity>,
    @InjectEntityManager()
    manager: EntityManager
  ) {
    super(target, manager)
  }
}
