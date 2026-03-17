import {
  IRegisterBodysDto,
  IRegisterResponseDto,
} from '@eace-learning/lib.types'
import { Match } from '@eace-learning/lib.common/decorators'
import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsString, MinLength } from 'class-validator'

export class RegisterBodysDto implements IRegisterBodysDto {
  @ApiProperty({ example: 'johndoe' })
  @IsString()
  @MinLength(3)
  username: string

  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email: string

  @ApiProperty({ example: 'John' })
  @IsString()
  @MinLength(1)
  firstName: string

  @ApiProperty({ example: 'Doe' })
  @IsString()
  @MinLength(1)
  lastName: string

  @ApiProperty({ example: 'password123' })
  @IsString()
  @MinLength(6)
  password: string

  @ApiProperty({ example: 'password123' })
  @IsString()
  @Match('password')
  passwordConfirmation: string
}

export class RegisterResponseDto implements IRegisterResponseDto {
  @ApiProperty()
  accessToken: string
}
