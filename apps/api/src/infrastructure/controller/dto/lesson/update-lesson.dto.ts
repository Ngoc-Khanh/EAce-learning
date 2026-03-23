import {
  IUpdateLessonBodyDto,
  IUpdateLessonResponseDto,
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

export class UpdateLessonBodyDto implements IUpdateLessonBodyDto {
  @ApiProperty({ required: false, example: 'Updated lesson title' })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  title?: string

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

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  duration?: number

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  order?: number

  @ApiProperty({ required: false, enum: LessonTypes })
  @IsOptional()
  @IsEnum(LessonTypes)
  type?: LessonTypes

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  isFree?: boolean
}

export class UpdateLessonResponseDto implements IUpdateLessonResponseDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  title: string

  @ApiProperty()
  order: number
}
