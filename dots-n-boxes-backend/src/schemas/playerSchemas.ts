import {z} from 'zod'

export const playerSchema = {
  search: {
    querystring: z.object({
      name: z.string().optional()
    })
  }
}
