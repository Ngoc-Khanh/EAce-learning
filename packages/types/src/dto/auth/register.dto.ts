export interface IRegisterBodysDto {
  email: string
  password: string
  passwordConfirmation: string
  firstName: string
  lastName: string
}

export interface IRegisterResponseDto {
  accessToken: string
}
