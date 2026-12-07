import {IPlayer} from './game'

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

export interface IProfile extends IPlayer{
  email?: string
  joinedAt: Date
}
