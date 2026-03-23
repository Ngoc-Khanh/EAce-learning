import {
  IChangePasswordBodyDto,
  IChangePasswordResponseDto,
} from '@eace-learning/lib.types'
import { Match } from '@eace-learning/lib.common/decorators'
import { ApiProperty } from '@nestjs/swagger'
import { IsString, MaxLength, MinLength } from 'class-validator'

export class ChangePasswordBodyDto implements IChangePasswordBodyDto {
  @ApiProperty({ example: 'oldPassword123' })
  @IsString()
  currentPassword: string

  @ApiProperty({ example: 'newPassword456' })
  @IsString()
  @MinLength(6)
  @MaxLength(128)
  newPassword: string

  @ApiProperty({ example: 'newPassword456' })
  @IsString()
  @Match('newPassword')
  confirmNewPassword: string
}

export class ChangePasswordResponseDto implements IChangePasswordResponseDto {
  @ApiProperty()
  message: string
}
