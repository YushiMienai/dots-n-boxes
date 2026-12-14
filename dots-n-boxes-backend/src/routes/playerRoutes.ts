import {FastifyInstance} from 'fastify'
import {PlayerService} from '@services'
import {verifyJWT} from '@hooks'
import {playerSchema} from '@schemas'
import {validate} from '@middleware'
import {PlayerPreview, PlayerSearch} from '@types'

export async function playerRoutes(fastify: FastifyInstance) {
  const playerService = new PlayerService()
  fastify.addHook('preHandler', verifyJWT)

  fastify.get('/player',
    async (request) =>
      playerService.getById(request.player.id)
  )

  fastify.get<{Querystring: PlayerSearch, Reply: PlayerPreview[] | null}>('/player/search',
    {preHandler: validate(playerSchema.search.querystring, 'query')},
    async (request) => {
      if (!request.query.name) {
        return null
      }
      return await playerService.getManyByName(request.query.name)
    }
  )
}
