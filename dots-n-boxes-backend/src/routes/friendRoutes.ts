import {FastifyInstance} from 'fastify'
import {verifyJWT} from '@hooks'
import {friendSchemas} from '@schemas'
import {validate} from '@middleware'

export async function friendRoutes(fastify: FastifyInstance) {
  fastify.addHook('preHandler', verifyJWT)

  // Список друзей
  fastify.get('/friends', async (request) => {
    const player = request.player!
    return await fastify.friendshipService.listFriends(player.id)
  })

  // Входящие заявки
  fastify.get('/friends/requests/incoming', async (request) => {
    const player = request.player!
    return await fastify.friendshipService.listIncomingRequests(player.id)
  })

  // Исходящие заявки
  fastify.get('/friends/requests/outgoing', async (request) => {
    const player = request.player!
    return await fastify.friendshipService.listOutgoingRequests(player.id)
  })

  // Отправить заявку
  fastify.post<{Params: {playerId: string}}>(
    '/friends/requests/:playerId',
    {preHandler: validate(friendSchemas.sendRequest.params, 'params')},
    async (request) => {
      const player = request.player!
      await fastify.friendshipService.sendRequest(player.id, request.params.playerId)
      return {success: true, message: 'Friend request sent'}
    }
  )

  // Принять заявку
  fastify.post<{Params: {requestId: string}}>(
    '/friends/requests/:requestId/accept',
    {preHandler: validate(friendSchemas.accept.params, 'params')},
    async (request) => {
      const player = request.player!
      await fastify.friendshipService.acceptRequest(player.id, request.params.requestId)
      return {success: true, message: 'Friend request accepted'}
    }
  )

  // Отклонить / отменить заявку
  fastify.delete<{Params: {requestId: string}}>(
    '/friends/requests/:requestId',
    {preHandler: validate(friendSchemas.decline.params, 'params')},
    async (request) => {
      const player = request.player!
      await fastify.friendshipService.declineRequest(player.id, request.params.requestId)
      return {success: true, message: 'Friend request removed'}
    }
  )

  // Удалить друга
  fastify.delete<{Params: {friendId: string}}>(
    '/friends/:friendId',
    {preHandler: validate(friendSchemas.remove.params, 'params')},
    async (request) => {
      const player = request.player!
      await fastify.friendshipService.removeFriend(player.id, request.params.friendId)
      return {success: true, message: 'Friend removed'}
    }
  )
}
