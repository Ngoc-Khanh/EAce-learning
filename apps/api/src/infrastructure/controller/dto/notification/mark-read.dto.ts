import { IMarkNotificationReadResponseDto } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'

export class MarkNotificationReadResponseDto
  implements IMarkNotificationReadResponseDto
{
  @ApiProperty()
  message: string
}
