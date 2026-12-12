import {z} from 'zod'
import {PlayerPreview} from './friendship'

export const authRequestSchema = z.object({
  name: z.string()
    .min(3, 'Имя должно содержать минимум 3 символа')
    .max(20, 'Имя должно содержать максимум 20 символов')
    .regex(/^[a-zA-Z0-9_]+$/, 'Имя должно только буквы, цифры и подчёркивание'),
  password: z.string()
    .min(6, 'Пароль должен содержать минимум 6 символов')
    .max(100, 'Пароль должен содержать максимум 100 символов')
})

export const authResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
  accessToken: z.string(),
  roomId: z.string().optional()
})

export type Profile = PlayerPreview & {
  email?: string
  joinedAt: Date
}

export type AuthRequest = z.infer<typeof authRequestSchema>
export type RegisterRequest = AuthRequest & {
  confirmPassword: string
}
export type AuthResponse = z.infer<typeof authResponseSchema>
