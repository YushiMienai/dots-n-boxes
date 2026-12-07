import {AppDataSource} from '@database'
import {FriendshipEntity, PlayerEntity} from '@entities'
import {
  AlreadyFriendsError,
  ForbiddenFriendshipAction,
  FriendshipNotFound,
  PlayerNotFoundForFriendship,
  SelfFriendshipError
} from '@errors'
import {EFriendshipStatus, IFriendRequest, IPlayer, IPlayerSearch} from '@types'
import {isPlayerOnline} from '@utils'
import {Server} from 'socket.io'
import {OnlineService} from '../auth/onlineService'

function canonical(a: string, b: string): [string, string] {
  return a < b ? [a, b] : [b, a]
}

type FriendPlayer = {id: string, name: string, isOnline: boolean}

export class FriendshipService {
  private friendshipRepo = AppDataSource.getRepository(FriendshipEntity)

  //constructor(private onlineService: OnlineService) {}
  constructor(private checkIsOnline: (playerId: string) => boolean) {}

  async sendRequest(senderId: string, receiverId: string): Promise<void> {
    if (senderId === receiverId) {
      throw new SelfFriendshipError()
    }

    await AppDataSource.transaction(async (manager) => {
      const playerRepo = manager.getRepository(PlayerEntity)
      const friendshipRepo = manager.getRepository(FriendshipEntity)

      const receiver = await playerRepo.findOne({where: {id: receiverId}, select: {id: true}})
      if (!receiver) {
        throw new PlayerNotFoundForFriendship()
      }

      const [a, b] = canonical(senderId, receiverId)

      const existing = await friendshipRepo.findOne({
        where: {userAId: a, userBId: b},
        lock: {mode: 'pessimistic_write'}
      })

      if (!existing) {
        await friendshipRepo.insert({
          userAId: a,
          userBId: b,
          status: EFriendshipStatus.PENDING,
          requestedById: senderId
        })
        return
      }

      if (existing.status === EFriendshipStatus.ACCEPTED) {
        throw new AlreadyFriendsError()
      }

      if (existing.requestedById === senderId) {
        return
      }

      await friendshipRepo.update(existing.id, {status: EFriendshipStatus.ACCEPTED})
    })
  }

  async acceptRequest(playerId: string, requestId: string): Promise<void> {
    await AppDataSource.transaction(async (manager) => {
      const friendshipRepo = manager.getRepository(FriendshipEntity)

      const request = await friendshipRepo.findOne({
        where: {id: requestId},
        lock: {mode: 'pessimistic_write'}
      })

      if (!request || request.status !== EFriendshipStatus.PENDING) {
        throw new FriendshipNotFound()
      }

      const isParticipant = request.userAId === playerId || request.userBId === playerId
      if (!isParticipant) {
        throw new ForbiddenFriendshipAction()
      }

      if (request.requestedById === playerId) {
        throw new ForbiddenFriendshipAction()
      }

      await friendshipRepo.update(request.id, {status: EFriendshipStatus.ACCEPTED})
    })
  }

  async declineRequest(playerId: string, requestId: string): Promise<void> {
    const request = await this.friendshipRepo.findOne({where: {id: requestId}})

    if (!request || request.status !== EFriendshipStatus.PENDING) {
      throw new FriendshipNotFound()
    }

    const isParticipant = request.userAId === playerId || request.userBId === playerId
    if (!isParticipant) {
      throw new ForbiddenFriendshipAction()
    }

    await this.friendshipRepo.delete(request.id)
  }

  async removeFriend(playerId: string, friendId: string): Promise<void> {
    const [a, b] = canonical(playerId, friendId)

    const friendship = await this.friendshipRepo.findOne({
      where: {userAId: a, userBId: b, status: EFriendshipStatus.ACCEPTED}
    })

    if (!friendship) {
      throw new FriendshipNotFound()
    }

    await this.friendshipRepo.delete(friendship.id)
  }

  /**
   * Список друзей: find по accepted, где я — одна из сторон,
   * с подгрузкой обеих сторон. Друга выбираем в JS.
   */
  async listFriends(playerId: string): Promise<IPlayer[]> {
    const rows = await this.friendshipRepo.find({
      where: [
        {userAId: playerId, status: EFriendshipStatus.ACCEPTED},
        {userBId: playerId, status: EFriendshipStatus.ACCEPTED}
      ],
      relations: {userA: true, userB: true},
      order: {updatedAt: 'ASC'}
    })

    const friends = rows.map(row => {
      const other = row.userAId === playerId ? row.userB : row.userA
      return {
        id: other.id,
        name: other.name,
        isOnline: this.checkIsOnline(other.id)
      }
    })

    return friends.sort((x, y) => x.name.localeCompare(y.name))
  }

  async listIncomingRequests(playerId: string): Promise<IFriendRequest[]> {
    return this.listPending(playerId, 'incoming')
  }

  async listOutgoingRequests(playerId: string): Promise<IFriendRequest[]> {
    return this.listPending(playerId, 'outgoing')
  }

  private async listPending(
    playerId: string,
    direction: 'incoming' | 'outgoing'
  ): Promise<IFriendRequest[]> {
    const where = direction === 'incoming'
      ? [
        {userAId: playerId, status: EFriendshipStatus.PENDING},
        {userBId: playerId, status: EFriendshipStatus.PENDING}
      ]
      : [
        {requestedById: playerId, status: EFriendshipStatus.PENDING}
      ]

    const rows = await this.friendshipRepo.find({
      where,
      relations: {userA: true, userB: true},
      order: {createdAt: 'DESC'}
    })

    const requests: IFriendRequest[] = []
    for (const row of rows) {
      // Направление фильтруем в JS: find не умеет «requestedById <> playerId» без operator'а.
      if (direction === 'incoming' && row.requestedById === playerId) {
        continue
      }

      const other = row.userAId === playerId ? row.userB : row.userA
      requests.push({
        id: row.id,
        player: {
          id: other.id,
          name: other.name,
        },
        createdAt: row.createdAt
      })
    }

    return requests
  }

  async areFriends(playerA: string, playerB: string): Promise<boolean> {
    if (playerA === playerB) {
      return false
    }
    const [a, b] = canonical(playerA, playerB)
    const count = await this.friendshipRepo.count({
      where: {userAId: a, userBId: b, status: EFriendshipStatus.ACCEPTED}
    })
    return count > 0
  }
}
