import {
  IResetProgressBodyDto,
  IResetProgressResponseDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { IsUUID } from 'class-validator'

export class ResetProgressBodyDto implements IResetProgressBodyDto {
  @ApiProperty({ example: 'uuid-of-course' })
  @IsUUID()
  courseGlobalId: string
}

export class ResetProgressResponseDto implements IResetProgressResponseDto {
  @ApiProperty()
  message: string
}
