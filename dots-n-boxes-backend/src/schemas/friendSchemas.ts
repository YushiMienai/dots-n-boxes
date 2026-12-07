import {z} from 'zod'

const successBody = z.object({
  success: z.boolean(),
  message: z.string()
})

const friendSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  isOnline: z.boolean()
})

const friendRequestSchema = z.object({
  id: z.uuid(),
  player: z.object({
    id: z.uuid(),
    name: z.string(),
    isOnline: z.boolean()
  }),
  createdAt: z.coerce.date()
})

export const friendSchemas = {
  list: {
    response: {
      200: z.array(friendSchema)
    }
  },

  incoming: {
    response: {
      200: z.array(friendRequestSchema)
    }
  },

  outgoing: {
    response: {
      200: z.array(friendRequestSchema)
    }
  },

  sendRequest: {
    params: z.object({
      playerId: z.uuid('Неверный формат ID игрока')
    }),
    response: {
      200: successBody
    }
  },

  accept: {
    params: z.object({
      requestId: z.uuid('Неверный формат ID заявки')
    }),
    response: {
      200: successBody
    }
  },

  decline: {
    params: z.object({
      requestId: z.uuid('Неверный формат ID заявки')
    }),
    response: {
      200: successBody
    }
  },

  remove: {
    params: z.object({
      friendId: z.uuid('Неверный формат ID друга')
    }),
    response: {
      200: successBody
    }
  }
}
