import {z} from 'zod'
import {roomBodySchema, roomSearchSchema} from '@types'

// ===== Базовые схемы =====

const errorSchema = z.object({
  error: z.string(),
  message: z.string().optional()
})

export const roomResponseSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  accessLevel: z.string(),
  maxPlayers: z.number(),
  boardSize: z.number(),
  gameType: z.string(),
  currentPlayersCount: z.number(),
  createdAt: z.date().transform(date => date.toISOString())
})

// ===== Общие схемы для ответов =====

const responses = {
  success: roomResponseSchema,
  badRequest: errorSchema,
  notFound: errorSchema.extend({
    resource: z.string().optional()
  }),
  conflict: errorSchema.extend({
    existingUser: z.string().optional()
  })
}

// ===== Схемы для эндпоинтов =====

export const roomSchemas = {
  getList: {
    querystring: roomSearchSchema,
    response: {
      200: z.array(roomResponseSchema),
      400: responses.badRequest
    }
  },

  getOne: {
    params: z.object({
      id: z.uuid('Неверный формат ID')
    }),
    response: {
      200: roomResponseSchema,
      400: responses.badRequest,
      404: responses.notFound
    }
  },

  create: {
    body: roomBodySchema,
    response: {
      201: roomResponseSchema,
      400: responses.badRequest,
      409: responses.conflict
    }
  },

  update: {
    params: z.object({
      id: z.uuid('Неверный формат ID')
    }),
    body: roomBodySchema,
    response: {
      200: roomResponseSchema,
      400: responses.badRequest,
      404: responses.notFound
    }
  },

  delete: {
    params: z.object({
      id: z.uuid('Неверный формат ID')
    }),
    response: {
      204: z.void(),
      400: responses.badRequest,
      404: responses.notFound
    }
  }
}

// ===== Типы =====

export type RoomSearch = z.infer<typeof roomSchemas.getList.querystring>
export type RoomResponse = z.infer<typeof roomResponseSchema>
export type RoomParams = z.infer<typeof roomSchemas.getOne.params>
