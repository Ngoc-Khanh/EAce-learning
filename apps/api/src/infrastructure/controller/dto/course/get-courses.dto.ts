import {
  CourseLevels,
  CourseStatuses,
  ICourseEntity,
  IGetCoursesQueryDto,
  IGetCoursesResponseDto,
} from '@eace-learning/lib.types'
import { PaginationMetaDto } from '@eace-learning/lib.common/dto'
import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator'

export class GetCoursesQueryDto implements IGetCoursesQueryDto {
  @ApiProperty({ required: false, default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number

  @ApiProperty({ required: false, default: 12 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  limit?: number

  @ApiProperty({ required: false, example: 'lap-trinh-web' })
  @IsOptional()
  @IsString()
  categorySlug?: string

  @ApiProperty({ required: false, enum: CourseLevels })
  @IsOptional()
  @IsEnum(CourseLevels)
  level?: CourseLevels

  @ApiProperty({ required: false, enum: CourseStatuses })
  @IsOptional()
  @IsEnum(CourseStatuses)
  status?: CourseStatuses

  @ApiProperty({ required: false, example: 'nestjs' })
  @IsOptional()
  @IsString()
  search?: string
}

export class GetCoursesResponseDto implements IGetCoursesResponseDto {
  @ApiProperty({ type: [Object] })
  courses: Omit<ICourseEntity, 'id'>[]

  @ApiProperty({ type: () => PaginationMetaDto })
  meta: PaginationMetaDto
}
