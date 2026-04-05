import { Global, Module } from '@nestjs/common'
import {
  ICreatePaymentUseCase,
  IGetMyPaymentsUseCase,
} from 'src/application/contracts/payment'
import { CreatePaymentUseCase } from './create-payment.use-case'
import { GetMyPaymentsUseCase } from './get-my-payments.use-case'

@Global()
@Module({
  providers: [
    { provide: ICreatePaymentUseCase, useClass: CreatePaymentUseCase },
    { provide: IGetMyPaymentsUseCase, useClass: GetMyPaymentsUseCase },
  ],
  exports: [ICreatePaymentUseCase, IGetMyPaymentsUseCase],
})
export class PaymentModule {}
