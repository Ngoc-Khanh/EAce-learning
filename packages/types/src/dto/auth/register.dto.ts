export interface IRegisterBodysDto {
  username: string
  email: string
  firstName: string
  lastName: string
  password: string
  passwordConfirmation: string
}

export interface IRegisterResponseDto {
  accessToken: string
}
