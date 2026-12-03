import {z} from 'zod'

export const googleAuthSchema = z.object({
  token: z.string().min(1, 'Токен обязателен'),
})

export type GoogleAuthInput = z.infer<typeof googleAuthSchema>
