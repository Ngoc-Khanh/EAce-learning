import { ICategoryEntity } from 'entities'

export interface IGetCategoriesResponseDto {
  categories: Omit<ICategoryEntity, 'id'>[]
}
