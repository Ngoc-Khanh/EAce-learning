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
  MinLength,
} from 'class-validator'

export class CreateLessonBodyDto implements ICreateLessonBodyDto {
  @ApiProperty({ example: 'Bài 1: Cài đặt môi trường' })
  @IsString()
  @MinLength(1)
  title: string

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  content?: string | null

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  videoUrl?: string | null

  @ApiProperty({ required: false, example: 600 })
  @IsOptional()
  @IsNumber()
  duration?: number

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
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
