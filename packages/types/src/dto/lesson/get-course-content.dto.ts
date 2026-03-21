export interface IGetCourseContentResponseDto {
  sections: {
    globalId: string
    title: string
    order: number
    lessons: {
      globalId: string
      title: string
      duration: number
      order: number
      type: string
      isFree: boolean
    }[]
  }[]
}
