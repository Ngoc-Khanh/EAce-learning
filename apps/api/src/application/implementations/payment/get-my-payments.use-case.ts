import { Inject, Injectable } from '@nestjs/common'
import {
  IGetMyPaymentsCommand,
  IGetMyPaymentsResult,
  IGetMyPaymentsUseCase,
} from 'src/application/contracts/payment'
import { UserNotFoundException } from 'src/domain/exceptions'
import {
  IPaymentRepository,
  IUserRepository,
} from 'src/domain/ports/repositories'

@Injectable()
export class GetMyPaymentsUseCase implements IGetMyPaymentsUseCase {
  public constructor(
    @Inject(IPaymentRepository)
    private readonly paymentRepository: IPaymentRepository,
    @Inject(IUserRepository)
    private readonly userRepository: IUserRepository
  ) {}

  public async handle(
    command: IGetMyPaymentsCommand
  ): Promise<IGetMyPaymentsResult> {
    const user = await this.userRepository.findOneBy({
      globalId: command.userGlobalId,
    })
    if (!user) throw new UserNotFoundException(command.userGlobalId)

    const payments = await this.paymentRepository.find({
      where: { userId: user.id },
      relations: ['course'],
      order: { createdAt: 'DESC' },
    })

    return {
      payments: payments.map((p) => ({
        globalId: p.globalId,
        amount: p.amount,
        method: p.method,
        status: p.status,
        transactionId: p.transactionId,
        paidAt: p.paidAt,
        createdAt: p.createdAt,
        course: {
          globalId: p.course.globalId,
          title: p.course.title,
          slug: p.course.slug,
          thumbnail: p.course.thumbnail ?? null,
        },
      })),
    }
  }
}
