import {
  IUpdateUserRoleBodyDto,
  IUpdateUserRoleResponseDto,
  UserRole,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { IsEnum } from 'class-validator'

export class UpdateUserRoleBodyDto implements IUpdateUserRoleBodyDto {
  @ApiProperty({ enum: UserRole })
  @IsEnum(UserRole)
  role: UserRole
}

export class UpdateUserRoleResponseDto implements IUpdateUserRoleResponseDto {
  @ApiProperty()
  message: string
}
