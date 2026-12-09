import {z} from 'zod'
import {friendRequestSchema, playerSchema} from '@types'

const successBody = z.object({
  success: z.boolean(),
  message: z.string()
})

export const friendSchemas = {
  list: {
    response: {
      200: z.array(playerSchema)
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
