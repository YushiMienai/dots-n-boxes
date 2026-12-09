import {z} from 'zod'
import {authRequestSchema, authResponseSchema} from '@types'

const errorBody = z.object({
  error: z.string(),
  message: z.string().optional()
})

export const authSchemas = {
  register: {
    body: authRequestSchema,
    response: {
      201: authResponseSchema,
      400: errorBody,
      409: errorBody.extend({existingUser: z.string()})
    }
  },
  login: {
    body: authRequestSchema,
    response: {
      200: authResponseSchema,
      400: errorBody,
      401: errorBody.extend({reason: z.string().optional()})
    }
  }
}
