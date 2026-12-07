import {IPlayer} from './game'

export enum EFriendshipStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
}

export interface IFriendship {
  id: string
  userAId: string
  userBId: string
  status: EFriendshipStatus
  requestedById: string
  createdAt: Date
  updatedAt: Date
  userA?: IPlayer
  userB?: IPlayer
}

export interface IPlayerSearch {
  id: string
  name: string
}

// Входящая/исходящая заявка
export interface IFriendRequest {
  id: string
  player: IPlayerSearch
  createdAt: Date
}
