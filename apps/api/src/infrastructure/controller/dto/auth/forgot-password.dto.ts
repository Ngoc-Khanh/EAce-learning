import {
  IForgotPasswordBodyDto,
  IForgotPasswordResponseDto,
  IResetPasswordBodyDto,
  IResetPasswordResponseDto,
} from '@eace-learning/lib.types'
import { Match } from '@eace-learning/lib.common/decorators'
import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator'

export class ForgotPasswordBodyDto implements IForgotPasswordBodyDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email: string
}

export class ForgotPasswordResponseDto implements IForgotPasswordResponseDto {
  @ApiProperty()
  message: string
}

export class ResetPasswordBodyDto implements IResetPasswordBodyDto {
  @ApiProperty()
  @IsString()
  token: string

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

export class ResetPasswordResponseDto implements IResetPasswordResponseDto {
  @ApiProperty()
  message: string
}
