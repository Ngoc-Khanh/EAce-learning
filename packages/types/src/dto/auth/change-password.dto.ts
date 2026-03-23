export interface IChangePasswordBodyDto {
  currentPassword: string
  newPassword: string
  confirmNewPassword: string
}

export interface IChangePasswordResponseDto {
  message: string
}
