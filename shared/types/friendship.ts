import {Player, playerSchema} from './game'
import {EFriendshipStatus} from './enum'
import {z} from 'zod'

export const playerSearchSchema = z.object({
  name: z.string().trim().min(1),
})
export type PlayerSearch = z.infer<typeof playerSearchSchema>

export const playerPreviewSchema = z.object({
  id: z.uuid(),
  name: z.string()
})

export type PlayerPreview = z.infer<typeof playerPreviewSchema>

export type Friendship = {
  id: string
  userAId: string
  userBId: string
  status: EFriendshipStatus
  requestedById: string
  createdAt: Date
  updatedAt: Date
  userA?: Player
  userB?: Player
}

export const friendRequestSchema = z.object({
  id: z.uuid(),
  player: playerSchema,
  createdAt: z.coerce.date()
})

export const friendPendingRequestSchema = z.object({
  id: z.uuid(),
  player: playerPreviewSchema,
  createdAt: z.coerce.date()
})

// Входящая/исходящая заявка
export type FriendRequest = z.infer<typeof friendRequestSchema>
export type FriendPendingRequest = z.infer<typeof friendPendingRequestSchema>
