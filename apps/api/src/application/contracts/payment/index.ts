import { IUseCase } from '@eace-learning/lib.common'
import {
  ICreatePaymentBodyDto,
  ICreatePaymentResponseDto,
  IGetMyPaymentsResponseDto,
} from '@eace-learning/lib.types'

// Create Payment
export interface ICreatePaymentCommand extends ICreatePaymentBodyDto {
  userGlobalId: string
}
export interface ICreatePaymentResult extends ICreatePaymentResponseDto {}

export interface ICreatePaymentUseCase extends IUseCase<
  ICreatePaymentCommand,
  ICreatePaymentResult
> {}
export const ICreatePaymentUseCase = Symbol('ICreatePaymentUseCase')

// Get My Payments
export interface IGetMyPaymentsCommand {
  userGlobalId: string
}
export interface IGetMyPaymentsResult extends IGetMyPaymentsResponseDto {}

export interface IGetMyPaymentsUseCase extends IUseCase<
  IGetMyPaymentsCommand,
  IGetMyPaymentsResult
> {}
export const IGetMyPaymentsUseCase = Symbol('IGetMyPaymentsUseCase')
