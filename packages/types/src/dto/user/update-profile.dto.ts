export interface IUpdateProfileParamsDto {
  firstName?: string
  lastName?: string
  avatar?: string | null
}

export interface IUpdateProfileResponseDto {
  message: string
}
