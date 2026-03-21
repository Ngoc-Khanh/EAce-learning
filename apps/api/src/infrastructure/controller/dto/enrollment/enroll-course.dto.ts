import {
  IEnrollCourseBodyDto,
  IEnrollCourseResponseDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { IsUUID } from 'class-validator'

export class EnrollCourseBodyDto implements IEnrollCourseBodyDto {
  @ApiProperty({ example: 'uuid-of-course' })
  @IsUUID()
  courseGlobalId: string
}

export class EnrollCourseResponseDto implements IEnrollCourseResponseDto {
  @ApiProperty()
  message: string

  @ApiProperty()
  enrollmentGlobalId: string
}
