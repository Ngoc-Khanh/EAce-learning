export enum PaymentStatuses {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
}

export enum PaymentMethods {
  CREDIT_CARD = 'CREDIT_CARD',
  BANK_TRANSFER = 'BANK_TRANSFER',
  E_WALLET = 'E_WALLET',
}

export interface IPayment {
  amount: number
  method: PaymentMethods
  status: PaymentStatuses
  transactionId: string
  paidAt: Date | null
}
