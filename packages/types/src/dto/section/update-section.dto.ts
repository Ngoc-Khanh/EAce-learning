export interface IUpdateSectionBodyDto {
  title?: string
  order?: number
}

export interface IUpdateSectionResponseDto {
  globalId: string
  title: string
  order: number
}
