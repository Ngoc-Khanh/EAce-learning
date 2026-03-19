export interface IUpdateProfileParamsDto {
  firtName?: string
  lastName?: string
  avatar?: string | null
}

export interface IUpdateProfileResponseDto {
  message: string
}
