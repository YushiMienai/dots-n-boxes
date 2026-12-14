import {z} from 'zod'
import {EAccessLevel, EGameType} from './enum' // ваши enum-ы из shared
import {ROOM_LIMITS} from '../constants'

export const roomResponseSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  accessLevel: z.enum(EAccessLevel),
  maxPlayers: z.number(),
  boardSize: z.number(),
  gameType: z.enum(EGameType),
  currentPlayersCount: z.number(),
  createdAt: z.date()//.transform(date => date.toISOString())
})

// Схема для query-параметров поиска (единая для фронта и бэка)
export const roomSearchSchema = z.object({
  name: z.string().optional(),
  maxPlayers: z.coerce
    .number()
    .min(ROOM_LIMITS.PLAYERS_MIN)
    .max(ROOM_LIMITS.PLAYERS_MAX)
    .optional(),
  boardSize: z.coerce
    .number()
    //.refine((v): v is 5 | 10 => ROOM_LIMITS.BOARD_SIZES.includes(v as 5 | 10))
    .optional(),
  accessLevel: z.enum(EAccessLevel).optional(),
  gameType: z.enum(EGameType).optional(),
})

// Схема создания/обновления комнаты (пригодится и на фронте в React Hook Form!)
export const roomBodySchema = z
  .object({
    name: z
      .string()
      .min(ROOM_LIMITS.NAME_MIN, `Название должно содержать минимум ${ROOM_LIMITS.NAME_MIN} символа`)
      .max(ROOM_LIMITS.NAME_MAX, `Название должно содержать максимум ${ROOM_LIMITS.NAME_MAX} символов`),
    maxPlayers: z
      .number()
      .min(ROOM_LIMITS.PLAYERS_MIN, `Минимум ${ROOM_LIMITS.PLAYERS_MIN} игрока`)
      .max(ROOM_LIMITS.PLAYERS_MAX, `Максимум ${ROOM_LIMITS.PLAYERS_MAX} игрока`)
      .default(ROOM_LIMITS.PLAYERS_MIN),
    boardSize: z
      .number()
      .refine((v) => ROOM_LIMITS.BOARD_SIZES.includes(v as 5 | 10), {
        message: 'Размер поля должен быть 5 или 10',
      })
      .default(10),
    accessLevel: z.enum(EAccessLevel).default(EAccessLevel.PUBLIC),
    gameType: z.enum(EGameType).default(EGameType.CLASSIC),
    password: z.string().max(100).nullish(),
  })
  .superRefine((data, ctx) => {
    if (data.accessLevel === EAccessLevel.PASSWORD && !data.password?.trim()) {
      ctx.addIssue({
        code: 'custom',
        path: ['password'],
        message: 'Для комнаты с паролем пароль обязателен',
      })
    }
  })

// Типы, автоматически выведенные из схем
export type RoomResponse = z.infer<typeof roomResponseSchema>
export type RoomMeta = RoomResponse & {password: string | null}
export type RoomSearch = z.infer<typeof roomSearchSchema>
export type RoomRequest = z.infer<typeof roomBodySchema>
