import {
  ICompleteLessonBodyDto,
  ICompleteLessonResponseDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { IsUUID } from 'class-validator'

export class CompleteLessonBodyDto implements ICompleteLessonBodyDto {
  @ApiProperty({ example: 'uuid-of-lesson' })
  @IsUUID()
  lessonGlobalId: string
}

export class CompleteLessonResponseDto implements ICompleteLessonResponseDto {
  @ApiProperty()
  message: string

  @ApiProperty()
  courseProgress: number
}
