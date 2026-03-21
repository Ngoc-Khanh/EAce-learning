export interface ICreateReviewBodyDto {
  courseGlobalId: string
  rating: number
  comment?: string | null
}

export interface ICreateReviewResponseDto {
  globalId: string
  message: string
}
