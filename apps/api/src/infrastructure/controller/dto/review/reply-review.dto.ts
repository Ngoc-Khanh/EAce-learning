import {
  IReplyReviewBodyDto,
  IReplyReviewResponseDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { IsString, MaxLength, MinLength } from 'class-validator'

export class ReplyReviewBodyDto implements IReplyReviewBodyDto {
  @ApiProperty({ example: 'Thank you for your feedback!' })
  @IsString()
  @MinLength(1)
  @MaxLength(5000)
  reply: string
}

export class ReplyReviewResponseDto implements IReplyReviewResponseDto {
  @ApiProperty()
  message: string
}
