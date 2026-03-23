import { PaginationMetaDto } from '@eace-learning/lib.common/dto'
import {
  IGetCourseReviewResponseDto,
  IGetCourseReviewsQueryDto,
} from '@eace-learning/lib.types'
import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { IsNumber, IsOptional, Min } from 'class-validator'

export class GetCourseReviewsQueryDto implements IGetCourseReviewsQueryDto {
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

class ReviewUserDto {
  @ApiProperty()
  globalId: string

  @ApiProperty()
  firstName: string

  @ApiProperty()
  lastName: string

  @ApiProperty({ nullable: true })
  avatar: string | null
}

class ReviewItemDto {
  @ApiProperty()
  globalId: string

  @ApiProperty({ example: 5 })
  rating: number

  @ApiProperty({ nullable: true })
  comment: string | null

  @ApiProperty()
  createdAt: Date

  @ApiProperty({ type: () => ReviewUserDto })
  user: ReviewUserDto
}

export class GetCourseReviewsResponseDto implements IGetCourseReviewResponseDto {
  @ApiProperty({ type: [ReviewItemDto] })
  reviews: ReviewItemDto[]

  @ApiProperty({ example: 4.5 })
  averageRating: number

  @ApiProperty({ example: 100 })
  totalReviews: number

  @ApiProperty({ type: () => PaginationMetaDto })
  meta: PaginationMetaDto
}
