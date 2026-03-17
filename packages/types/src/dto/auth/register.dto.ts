export interface IRegisterParamsDto {
  email: string
  password: string
  firstName: string
  lastName: string
}

export interface IRegisterResponseDto {
  accessToken: string
}
