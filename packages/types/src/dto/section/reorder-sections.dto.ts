export interface IReorderSectionsBodyDto {
  courseGlobalId: string
  /** Ordered array of section globalIds — index = new order */
  sectionGlobalIds: string[]
}

export interface IReorderSectionsResponseDto {
  message: string
}
