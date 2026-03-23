export interface IReorderLessonsBodyDto {
  sectionGlobalId: string
  /** Ordered array of lesson globalIds — index = new order */
  lessonGlobalIds: string[]
}

export interface IReorderLessonsResponseDto {
  message: string
}
