import fp from 'fastify-plugin'
import {authRoutes, friendRoutes, playerRoutes, roomRoutes} from '@routes'

export default fp(async (fastify) => {
  await fastify.register(authRoutes)
  await fastify.register(roomRoutes)
  await fastify.register(playerRoutes)
  await fastify.register(friendRoutes)

  fastify.get('/health', async () => {
    return {status: 'ok', timestamp: new Date().toISOString()}
  })
}, {
  name: 'routes',
  dependencies: ['auth', 'player', 'token', 'jwt', 'friend']
})
