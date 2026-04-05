import {
  ICreatePaymentBodyDto,
  ICreatePaymentResponseDto,
  PaymentMethods,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { IsEnum, IsNotEmpty, IsString } from 'class-validator'

export class CreatePaymentBodyDto implements ICreatePaymentBodyDto {
  @ApiProperty({ example: 'course-global-id' })
  @IsString()
  @IsNotEmpty()
  courseGlobalId: string

  @ApiProperty({ enum: PaymentMethods, example: PaymentMethods.CREDIT_CARD })
  @IsEnum(PaymentMethods)
  method: PaymentMethods
}

export class CreatePaymentResponseDto implements ICreatePaymentResponseDto {
  @ApiProperty()
  message: string

  @ApiProperty()
  paymentGlobalId: string

  @ApiProperty()
  status: string
}
