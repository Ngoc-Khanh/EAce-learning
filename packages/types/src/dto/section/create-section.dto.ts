export interface ICreateSectionBodyDto {
  title: string
  order?: number
  courseGlobalId: string
}

export interface ICreateSectionResponseDto {
  globalId: string
  title: string
  order: number
}
