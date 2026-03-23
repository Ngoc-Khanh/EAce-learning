import {
  IUpdateUserStatusBodyDto,
  IUpdateUserStatusResponseDto,
  UserStatuses,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { IsEnum } from 'class-validator'

export class UpdateUserStatusBodyDto implements IUpdateUserStatusBodyDto {
  @ApiProperty({ enum: UserStatuses })
  @IsEnum(UserStatuses)
  status: UserStatuses
}

export class UpdateUserStatusResponseDto implements IUpdateUserStatusResponseDto {
  @ApiProperty()
  message: string
}
