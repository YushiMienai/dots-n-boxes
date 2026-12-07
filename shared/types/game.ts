import {EGameStatus, EGameType} from './enum'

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

export interface IGameStateClassic {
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
  gameType: EGameType.CLASSIC
}

export interface IGameStateBlitz extends Omit<IGameStateClassic, 'gameType'> {
  gameType: EGameType.BLITZ
  turnDuration: number
  turnDeadline: number
  skippedTurns: Record<string, number>
}

export type IGameState = IGameStateClassic | IGameStateBlitz
