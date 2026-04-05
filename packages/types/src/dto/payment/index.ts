import { PaymentMethods, PaymentStatuses } from 'models'

export interface ICreatePaymentBodyDto {
  courseGlobalId: string
  method: PaymentMethods
}

export interface ICreatePaymentResponseDto {
  message: string
  paymentGlobalId: string
  status: string
}

export interface IGetMyPaymentsResponseDto {
  payments: {
    globalId: string
    amount: number
    method: PaymentMethods
    status: PaymentStatuses
    transactionId: string
    paidAt: Date | null
    createdAt: Date
    course: {
      globalId: string
      title: string
      slug: string
      thumbnail: string | null
    }
  }[]
}
