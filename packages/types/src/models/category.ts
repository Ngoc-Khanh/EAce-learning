export interface ICategory {
  name: string
  slug: string
  description?: string | null
  thumbnail?: string | null
  parentId?: number | null
}
