import {
  EnrollmentStatuses,
  IUpdateEnrollmentStatusBodyDto,
  IUpdateEnrollmentStatusResponseDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { IsEnum, IsUUID } from 'class-validator'

export class UpdateEnrollmentStatusBodyDto implements IUpdateEnrollmentStatusBodyDto {
  @ApiProperty({
    enum: EnrollmentStatuses,
    example: EnrollmentStatuses.CANCELED,
  })
  @IsEnum(EnrollmentStatuses)
  status: EnrollmentStatuses
}

export class UpdateEnrollmentStatusParamDto {
  @ApiProperty({ example: 'uuid-of-course' })
  @IsUUID()
  courseGlobalId: string
}

export class UpdateEnrollmentStatusResponseDto implements IUpdateEnrollmentStatusResponseDto {
  @ApiProperty()
  message: string
}
