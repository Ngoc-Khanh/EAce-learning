import { ICourseEntity } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { InjectEntityManager } from '@nestjs/typeorm'
import { ICourseRepository } from 'src/domain/ports/repositories'
import { EntityManager, EntitySchema, Repository } from 'typeorm'

@Injectable()
export class CourseRepository
  extends Repository<ICourseEntity>
  implements ICourseRepository
{
  public constructor(
    @Inject(ICourseEntity)
    target: EntitySchema<ICourseEntity>,
    @InjectEntityManager()
    manager: EntityManager
  ) {
    super(target, manager)
  }
}
