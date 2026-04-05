import {
  IGetMyPaymentsResponseDto,
  PaymentMethods,
  PaymentStatuses,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'

class PaymentCourseDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  title: string

  @ApiProperty()
  slug: string

  @ApiProperty({ nullable: true })
  thumbnail: string | null
}

class PaymentItemDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  amount: number

  @ApiProperty({ enum: PaymentMethods })
  method: PaymentMethods

  @ApiProperty({ enum: PaymentStatuses })
  status: PaymentStatuses

  @ApiProperty()
  transactionId: string

  @ApiProperty({ nullable: true })
  paidAt: Date | null

  @ApiProperty()
  createdAt: Date

  @ApiProperty({ type: () => PaymentCourseDto })
  course: PaymentCourseDto
}

export class GetMyPaymentsResponseDto implements IGetMyPaymentsResponseDto {
  @ApiProperty({ type: [PaymentItemDto] })
  payments: PaymentItemDto[]
}
