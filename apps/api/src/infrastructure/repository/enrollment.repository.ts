import { IEnrollmentEntity } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { InjectEntityManager } from '@nestjs/typeorm'
import { IEnrollmentRepository } from 'src/domain/ports/repositories'
import { EntityManager, EntitySchema, Repository } from 'typeorm'

@Injectable()
export class EnrollmentRepository
  extends Repository<IEnrollmentEntity>
  implements IEnrollmentRepository
{
  public constructor(
    @Inject(IEnrollmentEntity)
    target: EntitySchema<IEnrollmentEntity>,
    @InjectEntityManager()
    manager: EntityManager
  ) {
    super(target, manager)
  }
}
