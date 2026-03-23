import {
  IGetUsersQueryDto,
  IGetUsersResponseDto,
  UserRole,
  UserStatuses,
} from '@eace-learning/lib.types'
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { IsEnum, IsOptional, IsString } from 'class-validator'
import { Type } from 'class-transformer'

export class GetUsersQueryDto implements IGetUsersQueryDto {
  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @Type(() => Number)
  page?: number

  @ApiPropertyOptional({ example: 10 })
  @IsOptional()
  @Type(() => Number)
  limit?: number

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  search?: string

  @ApiPropertyOptional({ enum: UserRole })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole

  @ApiPropertyOptional({ enum: UserStatuses })
  @IsOptional()
  @IsEnum(UserStatuses)
  status?: UserStatuses
}

export class GetUsersResponseDto implements IGetUsersResponseDto {
  @ApiProperty()
  users: IGetUsersResponseDto['users']

  @ApiProperty()
  meta: IGetUsersResponseDto['meta']
}
