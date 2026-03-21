import { ApiProperty } from '@nestjs/swagger'

export class MarkAllReadResponseDto {
  @ApiProperty()
  message: string

  @ApiProperty()
  count: number
}
