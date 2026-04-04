import { ILoginBodysDto, ILoginResponseDto } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsString } from 'class-validator'
import { UserEntity } from 'src/infrastructure/entity'

export class LoginBodyDto implements ILoginBodysDto {
  @ApiProperty({ example: 'user@example.com or johndoe' })
  @IsString()
  @IsNotEmpty()
  account: string

  @ApiProperty({ example: 'password123' })
  @IsString()
  password: string
}

export class LoginResponseDto implements ILoginResponseDto {
  @ApiProperty()
  accessToken: string

  @ApiProperty()
  refreshToken: string

  @ApiProperty({ type: () => UserEntity })
  user: Pick<UserEntity, 'globalId' | 'username' | 'email' | 'role'>
}
