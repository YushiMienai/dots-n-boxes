import {FastifyInstance} from 'fastify'
import {getCookie} from '@utils'
import {GoogleAuthService, PlayerService} from '@services'
import {InvalidTokenError} from '@errors'
import {authSchemas, googleAuthSchema} from '@schemas'
import {AuthRequest, AuthResponse} from '@types'
import {validate} from '@middleware'

declare module 'fastify' {
  interface FastifyInstance {
    playerService: PlayerService
  }
}

export async function authRoutes(fastify: FastifyInstance) {
  const googleAuthService = new GoogleAuthService()

  fastify.post<{Body: AuthRequest, Reply: AuthResponse}>('/register',
    {preHandler: validate(authSchemas.register.body, 'body')},
    async (request, reply): Promise<AuthResponse> => {
      const {name, password} = request.body
      const player = await fastify.authService.register({name, password})
      const {accessToken, refreshToken} = await fastify.tokenService.generate(player, {
        userAgent: request.headers['user-agent'],
        ipAddress: request.ip
      })
      reply.code(201)
      reply.header('Set-Cookie',
        `refreshToken=${refreshToken}; HttpOnly; Path=/; Max-Age=604800; Secure; SameSite=None`
      )
      return {id: player.id, name: player.name, accessToken}
    }
  )

  fastify.post<{Body: AuthRequest, Reply: AuthResponse}>('/login',
    {preHandler: validate(authSchemas.login.body, 'body')},
    async (request, reply): Promise<AuthResponse> => {
      const {name, password} = request.body
      const player = await fastify.authService.verifyCredentials({name, password})
      const {accessToken, refreshToken} = await fastify.tokenService.generate(player, {
        userAgent: request.headers['user-agent'],
        ipAddress: request.ip
      })
      const roomId = await fastify.playerService.getCurrentRoom(player.id)
      reply.header('Set-Cookie',
        `refreshToken=${refreshToken}; HttpOnly; Path=/; Max-Age=604800; Secure; SameSite=None`
      )
      return {id: player.id, name: player.name, accessToken, roomId}
    }
  )

  fastify.delete('/logout', async (request, reply) => {
    const refreshToken = getCookie(request, 'refreshToken')

    if (refreshToken) {
      await fastify.tokenService.revokeRefreshToken(refreshToken)
    }

    reply.header('Set-Cookie', 'refreshToken=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; HttpOnly')

    return {success: true}
  })

  fastify.post('/refresh',
    async (request) => {
      const refreshToken = getCookie(request, 'refreshToken')

      if (!refreshToken) {
        throw new InvalidTokenError()
      }

      const foundToken = await fastify.tokenService.validateRefreshToken(refreshToken)

      if (!foundToken) {
        throw new Error('No refresh token found')
      }

      const player = await fastify.playerService.getById(foundToken.playerId)

      if (!player) {
        throw new Error('No player found')
      }

      const accessToken = await fastify.jwtService.signAccessToken(player)

      return {accessToken}
    }
  )

  fastify.post('/google', async (request, reply) => {
    const parsed = googleAuthSchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.code(400).send({
        error: 'Ошибка валидации',
        details: parsed.error,
      })
    }

    try {
      const googleUser = await googleAuthService.verifyToken(parsed.data.token)
      const player = await fastify.authService.registerWithGoogle(googleUser)
      const {accessToken, refreshToken} = await fastify.tokenService.generate(player, {
        userAgent: request.headers['user-agent'],
        ipAddress: request.ip
      })

      reply.header('Set-Cookie',
        `refreshToken=${refreshToken}; HttpOnly; Path=/; Max-Age=604800; Secure; SameSite=None`
      )

      return reply.send({accessToken, ...player})
    } catch (err) {
      request.log.error(err, 'Ошибка авторизации через Google')
      return reply.code(401).send({
        error: 'Не удалось выполнить вход через Google',
      })
    }
  })

  // Без схемы - только аутентификация
  /*fastify.get('/profile',
    {preHandler: fastify.authenticate},
    authController.getProfile
  )*/
}
