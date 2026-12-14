import {RoomNotFound} from '@errors'
import {RoomRequest, RoomSearch, RoomResponse, RoomMeta} from '@types'
import {randomUUID} from 'crypto'

export class RoomService {
  private rooms = new Map<string, RoomMeta>()

  async getList(params: RoomSearch): Promise<RoomResponse[]> {
    const result: RoomResponse[] = []

    for (const room of this.rooms.values()) {
      if (params.name && !room.name.toLowerCase().includes(params.name.trim().toLowerCase())) continue
      if (params.maxPlayers !== undefined && room.maxPlayers !== params.maxPlayers) continue
      if (params.boardSize !== undefined && room.boardSize !== params.boardSize) continue
      if (params.accessLevel !== undefined && room.accessLevel !== params.accessLevel) continue
      if (params.gameType !== undefined && room.gameType !== params.gameType) continue

      result.push({
        ...room,
        currentPlayersCount: this.counts.get(room.id) ?? 0,
      })
    }

    result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    return result
  }

  async getRoom(id: string): Promise<RoomResponse> {
    const room = this.rooms.get(id)
    if (!room) throw new RoomNotFound()
    return room
  }

  async createRoom(input: RoomRequest): Promise<RoomResponse> {
    const room: RoomMeta = {
      id: randomUUID(),
      name: input.name,
      password: input.password ?? null,
      maxPlayers: input.maxPlayers,
      boardSize: input.boardSize,
      gameType: input.gameType,
      accessLevel: input.accessLevel,
      currentPlayersCount: 0,
      createdAt: new Date(),
    }
    this.rooms.set(room.id, room)
    this.counts.set(room.id, 0)
    return room
  }

  async getRoomWithPassword(id: string): Promise<RoomMeta> {
    const room = this.rooms.get(id)
    if (!room) throw new RoomNotFound()
    return room   // password уже внутри
  }

  // --- то, чего не было в БД-версии, но нужно теперь ---

  /** currentPlayersCount в памяти не считается join'ом — обновляем вручную. */
  private counts = new Map<string, number>()

  setPlayersCount(id: string, count: number): void {
    if (this.rooms.has(id)) this.counts.set(id, count)
  }

  deleteRoom(id: string): boolean {
    this.counts.delete(id)
    return this.rooms.delete(id)
  }
}
