import {
  CourseLevels,
  ICreateCourseBodyDto,
  ICreateCourseResponseDto,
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

export class CreateCourseBodyDto implements ICreateCourseBodyDto {
  @ApiProperty({ example: 'Khóa học NestJS từ cơ bản đến nâng cao' })
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  title: string

  @ApiProperty({ required: false, example: 'Học NestJS với các dự án thực tế' })
  @IsOptional()
  @IsString()
  @MaxLength(5000)
  description?: string | null

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(2048)
  thumbnail?: string | null

  @ApiProperty({ example: 299000 })
  @IsNumber()
  @Min(0)
  price: number

  @ApiProperty({ enum: CourseLevels, example: CourseLevels.BEGINNER })
  @IsEnum(CourseLevels)
  level: CourseLevels

  @ApiProperty({ example: 'uuid-of-category' })
  @IsString()
  categoryGlobalId: string
}

export class CreateCourseResponseDto implements ICreateCourseResponseDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  title: string

  @ApiProperty()
  slug: string
}
