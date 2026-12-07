import fp from 'fastify-plugin'
import {OnlineService} from '@services'

declare module 'fastify' {
  interface FastifyInstance {
    onlineService: OnlineService
  }
}

export default fp(async (fastify) => {
  const onlineService = new OnlineService()
  fastify.decorate('onlineService', onlineService)
}, {name: 'online'})
