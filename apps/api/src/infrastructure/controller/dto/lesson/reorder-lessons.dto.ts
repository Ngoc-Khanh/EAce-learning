import {
  IReorderLessonsBodyDto,
  IReorderLessonsResponseDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { ArrayMinSize, IsArray, IsUUID } from 'class-validator'

export class ReorderLessonsBodyDto implements IReorderLessonsBodyDto {
  @ApiProperty({ example: 'uuid-of-section' })
  @IsUUID()
  sectionGlobalId: string

  @ApiProperty({ type: [String], example: ['uuid-1', 'uuid-2'] })
  @IsArray()
  @ArrayMinSize(1)
  @IsUUID('4', { each: true })
  lessonGlobalIds: string[]
}

export class ReorderLessonsResponseDto implements IReorderLessonsResponseDto {
  @ApiProperty()
  message: string
}
