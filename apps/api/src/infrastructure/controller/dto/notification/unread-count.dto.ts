import { IUnreadCountResponseDto } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'

export class UnreadCountResponseDto implements IUnreadCountResponseDto {
  @ApiProperty()
  count: number
}
