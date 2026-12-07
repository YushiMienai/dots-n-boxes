import {FastifyInstance} from 'fastify'
import {PlayerService, RoomService} from '@services'
import {verifyJWT} from '@hooks'
import {playerSchema} from '@schemas'
import {validate} from '@middleware'
import {EAccessLevel, IPlayerSearch} from '@types'
import {PlayerSearch} from '../schemas/playerSchemas'
import {PlayerEntity} from '@entities'

export async function playerRoutes(fastify: FastifyInstance) {
  const playerService = new PlayerService()
  const roomService = new RoomService()
  fastify.addHook('preHandler', verifyJWT)

  fastify.get('/player/room', async (request) =>
    await playerService.getCurrentRoom(request.player.id)
  )

  // Вход в комнату
  fastify.put<{Params: {id: string}, Body: {password?: string}}>('/player/room/:id',
    {preHandler: validate(playerSchema.enter.params, 'params')},
    async (request, reply) => {
      const {id: roomId} = request.params
      const {password} = request.body ?? {}

      const room = await roomService.getRoomWithPassword(roomId)
      if (room.accessLevel === EAccessLevel.PASSWORD && room.password !== password) {
        return reply.status(403).send({error: 'Invalid room password'})
      }

      await playerService.enterRoom(request.player.id, roomId)
      return {success: true, message: 'Entered room successfully'}
    }
  )

  // Выход из комнаты
  fastify.delete('/player/room',
    async (request) => {
      await playerService.leaveRoom(request.player.id)
      return {success: true, message: 'Left room successfully'}
    }
  )

  fastify.get('/player',
    async (request) =>
      playerService.getById(request.player.id)
  )

  fastify.get<{Querystring: PlayerSearch, Reply: IPlayerSearch[] | null}>('/player/search',
    {preHandler: validate(playerSchema.search.querystring, 'query')},
    async (request) => {
      if (!request.query.name) {
        return null
      }
      return await playerService.getManyByName(request.query.name)
    }
  )
}
