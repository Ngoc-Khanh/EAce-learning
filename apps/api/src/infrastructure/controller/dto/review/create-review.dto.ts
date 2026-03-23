import {
  ICreateReviewBodyDto,
  ICreateReviewResponseDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import {
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
} from 'class-validator'

export class CreateReviewBodyDto implements ICreateReviewBodyDto {
  @ApiProperty({ example: 'uuid-of-course' })
  @IsUUID()
  courseGlobalId: string

  @ApiProperty({ example: 5, minimum: 1, maximum: 5 })
  @IsInt()
  @Min(1)
  @Max(5)
  rating: number

  @ApiProperty({ required: false, example: 'Khóa học rất hay và dễ hiểu!' })
  @IsOptional()
  @IsString()
  @MaxLength(5000)
  comment?: string | null
}

export class CreateReviewResponseDto implements ICreateReviewResponseDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  message: string
}
