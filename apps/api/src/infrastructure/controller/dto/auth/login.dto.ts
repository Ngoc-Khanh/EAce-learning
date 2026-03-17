import { ILoginBodysDto, ILoginResponseDto } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsString } from 'class-validator'
import { UserEntity } from 'src/infrastructure/entity'

export class LoginBodyDto implements ILoginBodysDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email: string

  @ApiProperty({ example: 'password123' })
  @IsString()
  password: string
}

export class LoginResponseDto implements ILoginResponseDto {
  @ApiProperty()
  accessToken: string

  @ApiProperty({ type: () => UserEntity })
  user: Pick<UserEntity, 'globalId' | 'email' | 'role'>
}
