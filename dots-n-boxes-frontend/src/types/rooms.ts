import {EAccessLevel, EGameType} from '@types'

export interface IRoomRequest {
  name: string,
  maxPlayers: number
  boardSize: number
  password?: string
  accessLevel: EAccessLevel
  gameType: EGameType
}

export interface IRoomResponse {
  id: string
  name: string
  playersCount: number
  maxPlayers: number
  boardSize: number
  currentPlayersCount: number
  accessLevel: EAccessLevel
  gameType: EGameType
}
