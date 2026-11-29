import {EGameStatus} from './enum'

export interface IPlayer {
  id: string
  name: string
  isOnline: boolean
}

export interface ILine {
  lineId: string
  ownerId: string | null
}

export interface ICell {
  top: ILine
  bottom: ILine
  left: ILine
  right: ILine
  ownerId: string | null
}

export interface IGameState {
  roomId: string
  roomName: string
  players: IPlayer[]
  maxPlayers: number
  boardSize: number
  activePlayerIndex: number
  cells: ICell[]
  horizontalLines: ILine[]
  verticalLines: ILine[]
  status?: EGameStatus
  winnerId?: string | null
  resetVoteYes: number
}
