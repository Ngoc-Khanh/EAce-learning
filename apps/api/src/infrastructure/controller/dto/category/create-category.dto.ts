import {
  ICreateCategoryBodyDto,
  ICreateCategoryResponseDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import {
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator'

export class CreateCategoryBodyDto implements ICreateCategoryBodyDto {
  @ApiProperty({ example: 'Lập trình Web' })
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  name: string

  @ApiProperty({ required: false, example: 'Các khóa học về lập trình web' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string | null

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @MaxLength(2048)
  thumbnail?: string | null

  @ApiProperty({ required: false, example: null })
  @IsOptional()
  @IsNumber()
  parentId?: number | null
}

export class CreateCategoryResponseDto implements ICreateCategoryResponseDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  name: string

  @ApiProperty()
  slug: string
}
