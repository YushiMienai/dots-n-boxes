import {EGameStatus, EGameType} from './enum'
import {z} from 'zod'

export const playerSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  isOnline: z.boolean(),
})

export type Player = z.infer<typeof playerSchema>

export type Line = {
  lineId: string
  ownerId: string | null
}

export type Cell = {
  top: Line
  bottom: Line
  left: Line
  right: Line
  ownerId: string | null
}

export type GameStateClassic = {
  roomId: string
  roomName: string
  players: Player[]
  maxPlayers: number
  boardSize: number
  activePlayerIndex: number
  cells: Cell[]
  horizontalLines: Line[]
  verticalLines: Line[]
  status?: EGameStatus
  winnerId?: string | null
  resetVoteYes: string[]
  resetVoteRequester: string
  gameType: EGameType.CLASSIC
}

export type GameStateBlitz = Omit<GameStateClassic, 'gameType'> & {
  gameType: EGameType.BLITZ
  turnDuration: number
  turnDeadline: number
  skippedTurns: Record<string, number>
}

export type GameState = GameStateClassic | GameStateBlitz
