export interface IResetPasswordBodyDto {
  token: string
  newPassword: string
  confirmNewPassword: string
}

export interface IResetPasswordResponseDto {
  message: string
}
