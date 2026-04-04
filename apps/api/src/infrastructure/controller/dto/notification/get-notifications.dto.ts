import { PaginationMetaDto } from '@eace-learning/lib.common/dto'
import {
  IGetNotificationsQueryDto,
  IGetNotificationsResponseDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { IsNumber, IsOptional, Min } from 'class-validator'
import { NotificationTypes } from '@eace-learning/lib.types'

export class GetNotificationsQueryDto implements IGetNotificationsQueryDto {
  @ApiProperty({ required: false, default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number

  @ApiProperty({ required: false, default: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  limit?: number
}

class NotificationItemDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  title: string

  @ApiProperty()
  message: string

  @ApiProperty({ enum: NotificationTypes })
  type: NotificationTypes

  @ApiProperty({ nullable: true })
  link: string | null

  @ApiProperty()
  read: boolean

  @ApiProperty({ nullable: true })
  readAt: Date | null

  @ApiProperty()
  createdAt: Date
}

export class GetNotificationsResponseDto
  implements IGetNotificationsResponseDto
{
  @ApiProperty({ type: [NotificationItemDto] })
  notifications: NotificationItemDto[]

  @ApiProperty({ type: () => PaginationMetaDto })
  meta: PaginationMetaDto
}
