export interface ICreateCategoryParamsDto {
  name: string
  description?: string | null
  thumbnail?: string | null
  parentId?: number | null
}

export interface ICreateCategoryResponseDto {
  globalId: string
  name: string
  slug: string
}
