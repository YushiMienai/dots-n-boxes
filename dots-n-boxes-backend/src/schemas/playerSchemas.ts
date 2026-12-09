import {z} from 'zod'

const successBody = z.object({
  success: z.boolean(),
  message: z.string()
})

export const playerSchema = {
  enter: {
    params: z.object({
      id: z.uuid('Неверный формат ID')
    }),
    response: {
      200: successBody
    }
  },

  leave: {
    response: {
      200: successBody
    }
  },

  search: {
    querystring: z.object({
      name: z.string().optional()
    })
  }
}
