import {
  CourseLevels,
  IUpdateCourseBodyDto,
  IUpdateCourseResponseDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator'

export class UpdateCourseBodyDto implements IUpdateCourseBodyDto {
  @ApiProperty({ required: false, example: 'Updated course title' })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  title?: string

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(5000)
  description?: string | null

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(2048)
  thumbnail?: string | null

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  price?: number

  @ApiProperty({ required: false, enum: CourseLevels })
  @IsOptional()
  @IsEnum(CourseLevels)
  level?: CourseLevels

  @ApiProperty({ required: false, example: 'uuid-of-category' })
  @IsOptional()
  @IsString()
  categoryGlobalId?: string
}

export class UpdateCourseResponseDto implements IUpdateCourseResponseDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  title: string

  @ApiProperty()
  slug: string

  @ApiProperty()
  message: string
}
