import {
  IRegisterBodysDto,
  IRegisterResponseDto,
} from '@eace-learning/lib.types'
import { Match } from '@eace-learning/lib.common/decorators'
import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator'

export class RegisterBodysDto implements IRegisterBodysDto {
  @ApiProperty({ example: 'johndoe' })
  @IsString()
  @MinLength(3)
  @MaxLength(50)
  username: string

  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  @MaxLength(255)
  email: string

  @ApiProperty({ example: 'John' })
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  firstName: string

  @ApiProperty({ example: 'Doe' })
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  lastName: string

  @ApiProperty({ example: 'password123' })
  @IsString()
  @MinLength(6)
  @MaxLength(128)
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
