import { IPaymentEntity } from '@eace-learning/lib.types'
import { Inject, Injectable } from '@nestjs/common'
import { InjectEntityManager } from '@nestjs/typeorm'
import { IPaymentRepository } from 'src/domain/ports/repositories'
import { EntityManager, EntitySchema, Repository } from 'typeorm'

@Injectable()
export class PaymentRepository
  extends Repository<IPaymentEntity>
  implements IPaymentRepository
{
  public constructor(
    @Inject(IPaymentEntity)
    target: EntitySchema<IPaymentEntity>,
    @InjectEntityManager()
    manager: EntityManager
  ) {
    super(target, manager)
  }
}
