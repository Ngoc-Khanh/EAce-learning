import {
  IUpdateCategoryBodyDto,
  IUpdateCategoryResponseDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { IsOptional, IsString, MinLength } from 'class-validator'

export class UpdateCategoryBodyDto implements IUpdateCategoryBodyDto {
  @ApiProperty({ required: false, example: 'Lập trình Web' })
  @IsOptional()
  @IsString()
  @MinLength(1)
  name?: string

  @ApiProperty({ required: false, example: 'Các khóa học về lập trình web' })
  @IsOptional()
  @IsString()
  description?: string | null

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  thumbnail?: string | null
}

export class UpdateCategoryResponseDto implements IUpdateCategoryResponseDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  name: string

  @ApiProperty()
  slug: string
}
