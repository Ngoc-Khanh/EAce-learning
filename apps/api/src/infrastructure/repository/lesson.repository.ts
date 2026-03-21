import { ILessonEntity } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { InjectEntityManager } from '@nestjs/typeorm'
import { ILessonRepository } from 'src/domain/ports/repositories'
import { EntityManager, EntitySchema, Repository } from 'typeorm'

@Injectable()
export class LessonRepository
  extends Repository<ILessonEntity>
  implements ILessonRepository
{
  public constructor(
    @Inject(ILessonEntity)
    target: EntitySchema<ILessonEntity>,
    @InjectEntityManager()
    manager: EntityManager
  ) {
    super(target, manager)
  }
}
