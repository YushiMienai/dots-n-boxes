import {AppDataSource} from '@database'
import {PlayerEntity, RoomEntity} from '@entities'
import {RoomFullError, RoomNotFound} from '@errors'
import {ILike} from 'typeorm'

export class PlayerService {
  private playerRepo = AppDataSource.getRepository(PlayerEntity)

  async enterRoom(playerId: string, roomId: string): Promise<void> {
    await AppDataSource.transaction(async (manager) => {
      const playerRepo = manager.getRepository(PlayerEntity)
      const roomRepo = manager.getRepository(RoomEntity)

      const currentPlayer = await playerRepo.findOne({
        where: {id: playerId},
        relations: {gameRoom: true}
      })

      if (currentPlayer?.gameRoom) {
        throw new Error('Player is already in a room')
      }

      const room = await roomRepo.findOne({
        where: {id: roomId},
        relations: {players: true}
      })

      if (!room) {
        throw new RoomNotFound()
      }

      if (room.players.length >= room.maxPlayers) {
        throw new RoomFullError()
      }

      await playerRepo.update(playerId, {gameRoom: room, joinedAt: new Date()})
    })
  }

  async leaveRoom(playerId: string): Promise<void> {
    await AppDataSource.transaction(async (manager) => {
      const playerRepo = manager.getRepository(PlayerEntity)
      const player = await playerRepo.findOne({
        where: {id: playerId},
        select: {gameRoomId: true}
      })

      if (!player?.gameRoomId) {
        return
      }

      await playerRepo.update(playerId, {
        gameRoomId: null,
        gameRoom: null
      })
    })
  }

  async getCurrentRoom(playerId: string): Promise<string | undefined> {
    const player = await this.playerRepo.findOne({
      where: {id: playerId},
      select: {gameRoomId: true}
    })
    return player?.gameRoomId || undefined
  }

  async getPlayersInRoom(roomId: string): Promise<PlayerEntity[]> {
    return this.playerRepo.find({
      where: {gameRoomId: roomId},
      select: {id: true, name: true}  // только нужные поля
    })
  }

  async getById(id: string | undefined): Promise<PlayerEntity | null> {
    return await this.playerRepo.findOne({where: {id}})
  }

  async getByGoogleId(googleId: string): Promise<PlayerEntity | null> {
    return await this.playerRepo.findOne({where: {google_id: googleId}})
  }

  async getManyByName(name: string): Promise<PlayerEntity[] | []> {
    const escapedName = name.trim().replace(/[%_\\]/g, '\\$&')
    return await this.playerRepo.find({
      where: {name: ILike(`%${escapedName}%`)},
      select: {id: true, name: true},
      take: 10
    })
  }
}
