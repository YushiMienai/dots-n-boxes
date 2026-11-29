export interface IAuthResponse {
  id: string
  name: string
  accessToken: string
  roomId: string | undefined
}

export interface IAuthRequest {
  name: string
  password: string
}

export interface IRegisterRequest extends IAuthRequest {
  confirmPassword: string
}
