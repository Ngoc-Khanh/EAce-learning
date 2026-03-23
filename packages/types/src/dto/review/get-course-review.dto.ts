import {
  IPaginationQueryDto,
  IPaginationResponseDto,
} from '@eace-learning/lib.common/dto'

export interface IGetCourseReviewsQueryDto extends IPaginationQueryDto {}

export interface IGetCourseReviewResponseDto extends IPaginationResponseDto {
  reviews: {
    globalId: string
    rating: number
    comment: string | null
    createdAt: Date
    user: {
      globalId: string
      firstName: string
      lastName: string
      avatar: string | null
    }
  }[]
  averageRating: number
  totalReviews: number
}
