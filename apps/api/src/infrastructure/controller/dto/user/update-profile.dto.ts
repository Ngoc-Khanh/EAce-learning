import {
  IUpdateProfileParamsDto,
  IUpdateProfileResponseDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { IsOptional, IsString, MinLength } from 'class-validator'

export class UpdateProfileParamsDto implements IUpdateProfileParamsDto {
  @ApiProperty({ required: false, example: 'John' })
  @IsOptional()
  @IsString()
  @MinLength(1)
  firstName?: string

  @ApiProperty({ required: false, example: 'Doe' })
  @IsOptional()
  @IsString()
  @MinLength(1)
  lastName?: string

  @ApiProperty({ required: false, example: 'https://example.com/avatar.jpg' })
  @IsOptional()
  @IsString()
  avatar?: string | null
}

export class UpdateProfileResponseDto implements IUpdateProfileResponseDto {
  @ApiProperty()
  message: string
}
