import { ICertificateEntity } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { InjectEntityManager } from '@nestjs/typeorm'
import { ICertificateRepository } from 'src/domain/ports/repositories'
import { EntityManager, EntitySchema, Repository } from 'typeorm'

@Injectable()
export class CertificateRepository
  extends Repository<ICertificateEntity>
  implements ICertificateRepository
{
  public constructor(
    @Inject(ICertificateEntity)
    target: EntitySchema<ICertificateEntity>,
    @InjectEntityManager()
    manager: EntityManager
  ) {
    super(target, manager)
  }
}
