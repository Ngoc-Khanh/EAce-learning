import { IUserEntity } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { InjectEntityManager } from '@nestjs/typeorm'
import { IUserRepository } from 'src/domain/ports/repositories'
import { EntityManager, EntitySchema, Repository } from 'typeorm'

@Injectable()
export class UserRepository
  extends Repository<IUserEntity>
  implements IUserRepository
{
  public constructor(
    @Inject(IUserEntity)
    target: EntitySchema<IUserEntity>,
    @InjectEntityManager()
    manager: EntityManager
  ) {
    super(target, manager)
  }
}
