import {
  IUpdateSectionBodyDto,
  IUpdateSectionResponseDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import {
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator'

export class UpdateSectionBodyDto implements IUpdateSectionBodyDto {
  @ApiProperty({ required: false, example: 'Updated section title' })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  title?: string

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  order?: number
}

export class UpdateSectionResponseDto implements IUpdateSectionResponseDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  title: string

  @ApiProperty()
  order: number
}
