import {Server} from 'socket.io'
import {FastifyInstance} from 'fastify'
import {FRONTEND_URL} from '@constants'
import {Player} from '@types'
import {styleText} from 'node:util'

/**
 * Socket.IO: подписка на комнату и рассылка game-state.
 *
 * Аутентификация — io.use (JWT из handshake.auth.token).
 * socket.data.playerId/playerName — из токена, не из клиента.
 *
 * Ответственность:
 * - join-room: socket.join + gameManager.handlePlayerJoin + io.emit('game-state')
 * - leave-room: gameManager.handlePlayerLeave + io.emit('game-state')
 * - disconnect: gameManager.handleDisconnect + io.emit('game-state')
 * - move: gameManager.handleMove + io.emit('move-made') (позже)
 *
 * Не проверяет пароль — это HTTP (playerRoutes). Не пишет в БД —
 * это PlayerService/RoomService.
 *
 * Событие game-state (полное состояние) — для входа/выхода/F5.
 * Событие move-made (дельта) — для ходов (10×10 = ~75 КБ
 * полного состояния, дельта ~500 байт).
 */
export function setupSocket(fastify: FastifyInstance) {
  const io = new Server(fastify.server, {
    cors: {
      origin: FRONTEND_URL,
      credentials: true
    }
  })
  const gameManager = fastify.gameManager

  gameManager.setOnStateChange((roomId, state) => {
    io.to(`room:${roomId}`).emit('game-state', state)
  })

  io.engine.on('connection_error', (err) => {
    console.log(styleText('red', '❌ [Engine.IO Error]'), {
      code: err.code,
      message: err.message,
      context: err.context
    })
  })

  io.use(async (socket, next) => {
    const origin = socket.handshake.headers.origin   // откуда (домен: http://localhost:5173)
    const referer = socket.handshake.headers.referer // конкретная страница (http://localhost:5173/friends)
    const url = socket.handshake.url                 // путь самого сокет-запроса (/socket.io/?EIO=4...)

    console.log('Socket handshake:', {origin, referer, url})

    try {
      const token = socket.handshake.auth?.token
      if (!token) return next(new Error('Authentication error'))

      // Верифицируем токен через ваш JwtService
      const payload = await fastify.jwtService.verifyAccessToken(token)

      // Сохраняем данные игрока прямо в сокет
      socket.data.playerId = payload.id
      socket.data.playerName = payload.name

      next()
    } catch (err) {
      next(new Error(`Authentication error: ${err}`))
    }
  })

  io.on('connection', (socket) => {
    const {playerId, playerName} = socket.data
    console.log(
      styleText('green', '🟢 [CONNECT]'),
      `${playerName} (${playerId}) | socket: ${socket.id} | всего в io: ${io.sockets.sockets.size}`
    )
    fastify.onlineService.setPlayerOnline(socket.data.playerId, socket.id, true)

    socket.on('join-room', async ({roomId}, callback) => {
      try {
        const playerId = socket.data.playerId
        const playerName = socket.data.playerName
        const player: Player = {id: playerId, name: playerName, isOnline: true}

        // Сначала валидируем вход в GameManager (RoomFullError/RoomNotFound),
        // и только потом подписываем сокет на комнату. Иначе при ошибке
        // клиент уже получал бы game-state чужой комнаты.
        const state = await gameManager.handlePlayerJoin(roomId, player, socket.id)

        socket.join(`room:${roomId}`)
        socket.data.roomId = roomId

        // 3. Рассылаем ПОЛНОЕ состояние всем (включая себя)
        console.log('emit game-state', state.roomName, state.gameType)
        io.to(`room:${roomId}`).emit('game-state', state)

        callback?.({success: true})
      } catch (err) {
        callback?.({success: false, error: (err as Error).message})
      }
    })

    socket.on('leave-room', async (callback) => {
      try {
        const roomId = socket.data.roomId
        if (!roomId) return callback?.({success: true})

        // 1. Убираем из Socket.IO room
        socket.leave(`room:${roomId}`)

        // 2. Убираем из GameManager (передаём socketId — GameManager найдёт игрока по индексу)
        const state = await gameManager.handleLeaveRoom(socket.id)
        socket.data.roomId = null

        // 3. Рассылаем новое состояние остальным
        if (state) {
          io.to(`room:${roomId}`).emit('game-state', state)
        }

        callback?.({success: true})
      } catch (err) {
        callback?.({success: false, error: (err as Error).message})
      }
    })

    socket.on('disconnecting', (reason) => {
      console.log(
        styleText('yellow', '🟡 [DISCONNECTING]'),
        `${playerName} | socket: ${socket.id} | причина: ${reason}`
      )
    })

    socket.on('disconnect', async (reason) => {
      console.log(
        styleText('red', '🔴 [DISCONNECT]'),
        `${playerName} | socket: ${socket.id} | причина: ${reason} | осталось в io: ${io.sockets.sockets.size}`
      )
      const state = await gameManager.handleDisconnect(socket.id)
      if (state) {
        io.to(`room:${state.roomId}`).emit('game-state', state)
      }
      fastify.onlineService.setPlayerOnline(socket.data.playerId, socket.id, false)
    })

    socket.on('error', (err) => {
      console.log(styleText('red', '⚠️ [SOCKET ERROR]'), `${playerName} (${socket.id}):`, err)
    })

    socket.on('move', async ({roomId, lineId}, callback) => {
      try {
        const state = await gameManager.handleMove(roomId, lineId, socket.id)

        // Отправляем ПОЛНОЕ состояние всем в комнате
        io.to(`room:${roomId}`).emit('game-state', state)

        callback?.({success: true})
      } catch (err) {
        callback?.({success: false, error: (err as Error).message})
      }
    })

    socket.on('reset-request', async ({roomId}, callback) => {
      try {
        const state = await gameManager.handleSetVoteRequester(roomId, socket.data.playerId)
        socket.to(`room:${roomId}`).emit('reset-request', state)
        callback?.({success: true})
      } catch (err) {
        callback?.({success: false, error: (err as Error).message})
      }
    })

    socket.on('reset-answer', async ({roomId, answer}, callback) => {
      try {
        const state = await gameManager.handleReset(roomId, answer, socket.data.playerId)
        io.to(`room:${roomId}`).emit('game-state', state)
        callback?.({success: true})
      } catch (err) {
        callback?.({success: false, error: (err as Error).message})
      }
    })
  })

  return io
}
