import {FastifyRequest, FastifyReply} from 'fastify'
import {jwtVerify, errors} from 'jose'
import {JWT_SECRET_BYTES} from '@constants' // Путь к вашему секрету

// Определяем тип полезной нагрузки
export interface JWTPayload {
  id: string
  name: string
}

export async function verifyJWT(request: FastifyRequest, reply: FastifyReply) {
  try {
    const authHeader = request.headers.authorization

    // 1. Проверяем наличие заголовка
    if (!authHeader?.startsWith('Bearer ')) {
      return reply.status(401).send({error: 'Missing or invalid Authorization header'})
    }

    // 2. Извлекаем токен
    const token = authHeader.substring(7)

    // 3. Верифицируем с помощью jose
    const {payload} = await jwtVerify<JWTPayload>(
      token,
      JWT_SECRET_BYTES,
      {
        algorithms: ['HS256'], // Важно: ограничиваем алгоритмы для безопасности [citation:15]
        // Если нужно, можно добавить issuer/audience
      }
    )

    // 4. Записываем пользователя в request
    request.player = payload

  } catch (err) {
    // 1. Токен протух — полезно сообщить фронтенду, чтобы он запустил refresh-токен
    if (err instanceof errors.JWTExpired) {
      return reply.status(401).send({error: 'Token expired', code: 'TOKEN_EXPIRED'})
    }

    // 2. Любая другая ошибка валидации самого токена (подпись, формат и т.д.)
    if (err instanceof errors.JOSEError) {
      request.log.warn({err}, 'JWT verification failed')
      return reply.status(401).send({error: 'Invalid token'})
    }

    // 3. Непредвиденная ошибка сервера (например, упал код или кривой секрет)
    request.log.error({err}, 'Unexpected error during JWT verification')
    return reply.status(500).send({error: 'Internal server error'})
  }
}
