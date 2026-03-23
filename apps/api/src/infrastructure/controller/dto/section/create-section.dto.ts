import {
  ICreateSectionBodyDto,
  ICreateSectionResponseDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import {
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
} from 'class-validator'

export class CreateSectionBodyDto implements ICreateSectionBodyDto {
  @ApiProperty({ example: 'Chương 1: Giới thiệu NestJS' })
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  title: string

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  order?: number

  @ApiProperty({ example: 'uuid-of-course' })
  @IsUUID()
  courseGlobalId: string
}

export class CreateSectionResponseDto implements ICreateSectionResponseDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  title: string

  @ApiProperty()
  order: number
}
