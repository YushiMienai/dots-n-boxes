import fp from 'fastify-plugin'
import {FriendshipService} from '@services'
import {isPlayerOnline} from '@utils'

declare module 'fastify' {
  interface FastifyInstance {
    friendshipService: FriendshipService
  }
}

export default fp(async (fastify) => {
  //const onlineService = new OnlineService()
  fastify.decorate('friendshipService', new FriendshipService((playerId) => isPlayerOnline(fastify.io, playerId)))
}, {
  name: 'friend',
  dependencies: ['socket']
})
