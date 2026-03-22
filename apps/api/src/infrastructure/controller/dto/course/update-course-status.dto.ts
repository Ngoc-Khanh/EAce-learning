import { CourseStatuses } from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { IsEnum } from 'class-validator'

export class UpdateCourseStatusBodyDto {
  @ApiProperty({ enum: CourseStatuses, example: CourseStatuses.PUBLISHED })
  @IsEnum(CourseStatuses)
  status: CourseStatuses
}
