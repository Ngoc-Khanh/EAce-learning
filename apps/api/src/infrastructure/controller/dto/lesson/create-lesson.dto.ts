import {
  ICreateLessonBodyDto,
  ICreateLessonResponseDto,
  LessonTypes,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import {
  IsBoolean,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator'

export class CreateLessonBodyDto implements ICreateLessonBodyDto {
  @ApiProperty({ example: 'Bài 1: Cài đặt môi trường' })
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  title: string

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(100000)
  content?: string | null

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(2048)
  videoUrl?: string | null

  @ApiProperty({ required: false, example: 600 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  duration?: number

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  order?: number

  @ApiProperty({ enum: LessonTypes, example: LessonTypes.VIDEO })
  @IsEnum(LessonTypes)
  type: LessonTypes

  @ApiProperty({ required: false, default: false })
  @IsOptional()
  @IsBoolean()
  isFree?: boolean

  @ApiProperty({ example: 'uuid-of-section' })
  @IsString()
  sectionGlobalId: string
}

export class CreateLessonResponseDto implements ICreateLessonResponseDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  title: string

  @ApiProperty()
  order: number
}
