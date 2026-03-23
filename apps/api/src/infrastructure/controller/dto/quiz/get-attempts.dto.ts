import { PaginationMetaDto } from '@eace-learning/lib.common/dto'
import {
  IGetAttemptsQueryDto,
  IGetAttemptsResponseDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { IsNumber, IsOptional, Min } from 'class-validator'

export class GetAttemptsQueryDto implements IGetAttemptsQueryDto {
  @ApiProperty({ required: false, default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number

  @ApiProperty({ required: false, default: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  limit?: number
}

class AttemptItemDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  score: number

  @ApiProperty()
  passed: boolean

  @ApiProperty()
  submittedAt: Date
}

export class GetAttemptsResponseDto implements IGetAttemptsResponseDto {
  @ApiProperty({ type: [AttemptItemDto] })
  attempts: AttemptItemDto[]

  @ApiProperty({ type: () => PaginationMetaDto })
  meta: PaginationMetaDto
}
