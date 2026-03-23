export interface IUpdateCategoryBodyDto {
  name?: string
  description?: string | null
  thumbnail?: string | null
}

export interface IUpdateCategoryResponseDto {
  globalId: string
  name: string
  slug: string
}
