import {EGameStatus, EGameType, Cell, GameState, Line, Player} from '@types'
import {BOARD_SIZE} from '@constants'
import {RoomService} from './roomService'
import {findClosedCells, isBorderLine} from '@utils'
import {RoomFullError, RoomNotFound} from '@errors'

type StateChangeCallback = (roomId: string, state: GameState) => void

/**
 * Менеджер активных игр в памяти.
 *
 * Единственный источник правды для «кто в какой комнате сейчас».
 * Не знает про io (рассылка — в socket.ts) и не пишет в БД
 * (кроме RoomService.getRoom для maxPlayers).
 *
 * Map<roomId, GameState> — состояние теряется при рестарте сервера.
 * Для восстановления — снапшоты в БД (game_states), пока не реализовано.
 */
export class GameManager {
  private games = new Map<string, GameState>()
  private turnTimers = new Map<string, NodeJS.Timeout>()
  private onStateChange?: StateChangeCallback

  /**
   * Индекс socketId → {roomId, playerId}. Единственное место, где живёт
   * соответствие «сокет ↔ игрок». В GameState (и в players) socketId НЕ
   * хранится — клиенту это служебное поле не нужно.
   */
  private socketToPlayer = new Map<string, {roomId: string; playerId: string}>()

  public setOnStateChange(callback: StateChangeCallback) {
    this.onStateChange = callback
  }

  private clearTurnTimer(roomId: string) {
    const timer = this.turnTimers.get(roomId)
    if (timer) {
      clearTimeout(timer)
      this.turnTimers.delete(roomId)
    }
  }

  private startTurnTimer(state: GameState) {
    this.clearTurnTimer(state.roomId)

    // Таймер нужен только для BLITZ и только во время активной игры
    if (state.gameType !== EGameType.BLITZ || state.status !== EGameStatus.IN_PROGRESS) {
      return
    }

    const durationMs = state.turnDuration * 1000
    state.turnDeadline = Date.now() + durationMs

    const timer = setTimeout(() => {
      this.handleTurnTimeout(state.roomId)
    }, durationMs)

    this.turnTimers.set(state.roomId, timer)
  }

  private handleTurnTimeout(roomId: string) {
    const game = this.games.get(roomId) // или ваш способ получения стейта комнаты
    if (!game || game.gameType !== EGameType.BLITZ || game.status !== EGameStatus.IN_PROGRESS) {
      return
    }

    const currentPlayer = game.players[game.activePlayerIndex]
    if (currentPlayer) {
      // Увеличиваем счётчик пропусков
      game.skippedTurns[currentPlayer.id] = (game.skippedTurns[currentPlayer.id] ?? 0) + 1

      // Опционально: автопоражение после 3 пропусков подряд
      if (game.skippedTurns[currentPlayer.id] >= 3) {
        game.status = EGameStatus.FINISHED
        game.turnDeadline = 0
        const remainingPlayers = game.players.filter(p => p.id !== currentPlayer.id)
        game.winnerId = this.resolveWinner(game.cells, remainingPlayers)
        this.clearTurnTimer(roomId)
        this.onStateChange?.(roomId, game)
        return
      }
    }

    // Передаём ход следующему игроку и запускаем таймер заново
    game.activePlayerIndex = (game.activePlayerIndex + 1) % game.players.length
    this.startTurnTimer(game)

    // Рассылаем обновлённый стейт через Socket.IO
    this.onStateChange?.(roomId, game)
  }

  constructor(private roomService: RoomService) {}

  private validateMove(roomId: string, lineId: string, socketId: string) {
    const game = this.games.get(roomId)
    if (!game) throw new Error('Game not found')
    if (game.status !== EGameStatus.IN_PROGRESS) throw new Error('Not in progress')
    if (game.gameType === EGameType.BLITZ && game.turnDeadline && Date.now() > game.turnDeadline) {
      throw new Error('Время хода истекло')
    }

    const binding = this.socketToPlayer.get(socketId)
    if (!binding || binding.roomId !== roomId) throw new Error('Player not in game')

    const player = game.players.find(p => p.id === binding.playerId)
    if (!player) throw new Error('Player not in game')
    if (game.activePlayerIndex !== game.players.indexOf(player)) throw new Error('Not your turn')

    const lines = lineId.startsWith('h-') ? game.horizontalLines : game.verticalLines
    const line = lines.find(l => l.lineId === lineId)
    if (!line) throw new Error('Line not found')
    if (line.ownerId !== null) throw new Error('Line already drawn')

    return {game, player, line}
  }

  private hasUnreachableLeader(game: GameState): boolean {
    if (game.players.length < 2) return false

    const freeCells = game.cells.filter(c => c.ownerId === null).length
    if (freeCells === 0) return true

    // Считаем очки каждого игрока и сортируем по убыванию
    const scores = game.players
      .map(p => game.cells.filter(c => c.ownerId === p.id).length)
      .sort((a, b) => b - a)

    const leaderScore = scores[0]
    const runnerUpScore = scores[1]

    // Даже забрав все свободные клетки, второй игрок не догонит первого
    return leaderScore > runnerUpScore + freeCells
  }

  private resolveWinner(cells: Cell[], candidates: Player[]): string | null {
    if (candidates.length === 0) return null

    const scores = candidates.map(p => ({
      id: p.id,
      count: cells.filter(c => c.ownerId === p.id).length,
    }))
    const maxScore = Math.max(...scores.map(s => s.count))
    const winners = scores.filter(s => s.count === maxScore)

    return winners.length === 1 ? winners[0].id : null
  }

  /**
   * Привязывает socketId к игроку. Заодно чистит прежнюю привязку
   * этого же playerId (переподключение после F5), чтобы не оставлять
   * висящие сокеты в индексе.
   */
  private bindSocket(socketId: string, roomId: string, playerId: string) {
    for (const [sid, binding] of this.socketToPlayer) {
      if (binding.playerId === playerId) this.socketToPlayer.delete(sid)
    }
    this.socketToPlayer.set(socketId, {roomId, playerId})
  }

  private createInitialGameState(
    roomId: string,
    roomName: string,
    maxPlayers: number,
    boardSize: number = BOARD_SIZE,
    gameType: EGameType = EGameType.CLASSIC
  ): GameState {
    const SYSTEM_ID = 'system'
    // Генерируем все линии
    const horizontalLines: Line[] = []
    for (let row = 0; row <= boardSize; row++) {
      for (let col = 0; col < boardSize; col++) {
        horizontalLines.push({lineId: `h-${row}-${col}`, ownerId: [0, boardSize].includes(row) ? SYSTEM_ID : null})
      }
    }

    const verticalLines: Line[] = []
    for (let col = 0; col <= boardSize; col++) {
      for (let row = 0; row < boardSize; row++) {
        verticalLines.push({lineId: `v-${col}-${row}`, ownerId: [0, boardSize].includes(col) ? SYSTEM_ID : null})
      }
    }

    // Генерируем клетки
    const cells: Cell[] = []
    for (let row = 0; row < boardSize; row++) {
      for (let col = 0; col < boardSize; col++) {
        // Находим линии по их ID
        const top = horizontalLines.find(l => l.lineId === `h-${row}-${col}`)!
        const bottom = horizontalLines.find(l => l.lineId === `h-${row + 1}-${col}`)!
        const left = verticalLines.find(l => l.lineId === `v-${col}-${row}`)!
        const right = verticalLines.find(l => l.lineId === `v-${col + 1}-${row}`)!

        cells.push({
          top,
          bottom,
          left,
          right,
          ownerId: null,
        })
      }
    }

    const baseState = {
      roomId,
      roomName,
      players: [],
      maxPlayers,
      boardSize,
      activePlayerIndex: 0,
      cells,
      horizontalLines,
      verticalLines,
      status: EGameStatus.WAITING,
      winnerId: null,
      resetVoteYes: [],
      resetVoteRequester: ''
    }

    if (gameType === EGameType.BLITZ) {
      return {
        ...baseState,
        gameType: EGameType.BLITZ,
        turnDuration: 15,
        turnDeadline: 0,
        skippedTurns: {},
      }
    }

    return {
      ...baseState,
      gameType: EGameType.CLASSIC,
    }
  }

  /**
   * Добавляет игрока в активную игру.
   *
   * Если игры для roomId ещё нет — создаёт её из данных БД (через RoomService).
   * Если игрок с таким playerId уже в игре — обновляет socketId (F5/переподключение),
   * не плодя дубли.
   *
   * Бросает 'Room not found', если комнаты нет в БД.
   * Бросает 'Room is full', если в комнате maxPlayers игроков.
   *
   * @returns актуальный GameState (для рассылки через io.emit('game-state'))
   */
  async handlePlayerJoin(roomId: string, player: Player, socketId: string): Promise<GameState> {
    // добавить игрока в состояние игры
    let game = this.games.get(roomId)

    if (!game) {
      const room = await this.roomService.getRoom(roomId)
      if (!room) throw new RoomNotFound()

      game = this.createInitialGameState(roomId, room.name, room.maxPlayers, room.boardSize, room.gameType)

      // Засеваем игроков из БД (могли войти через HTTP до рестарта сервера).
      // isOnline = false — при join обновим статус.
      // Это критично для проверки maxPlayers: без этого in-memory
      // game.players пуст и лимит не соблюдается.
      /*if (room.players?.length) {
        game.players = room.players.map(p => ({
          id: p.id,
          name: p.name,
          isOnline: false,
        }))
        if (game.players.length >= game.maxPlayers) {
          game.status = EGameStatus.IN_PROGRESS
          this.startTurnTimer(game)
        }
      }*/

      this.games.set(roomId, game)
    }

    // Если этот playerId уже в комнате — обновляем индекс (переподключение).
    // Старую запись socketToPlayer для этого playerId (если была) чистим,
    // чтобы не копить висящие сокеты после F5.
    const existingPlayer = game.players.find(p => p.id === player.id)
    if (existingPlayer) {
      existingPlayer.isOnline = true
      this.bindSocket(socketId, roomId, player.id)
      return game
    }

    if (game.players.length >= game.maxPlayers) {
      throw new RoomFullError()
    }

    const newPlayer: Player = {id: player.id, name: player.name, isOnline: true}
    game.players.push(newPlayer)
    this.bindSocket(socketId, roomId, player.id)

    if (game.players.length === game.maxPlayers) {
      game.status = EGameStatus.IN_PROGRESS
      this.startTurnTimer(game)
    }

    return game
  }

  /**
   * Жёсткий выход: игрок удаляется из игры.
   * Используется при socket.emit('leave-room') — явный выход.
   *
   * Игрок удаляется из game.players. Если это был последний
   * игрок — игра удаляется из Map.
   *
   * Вызывается ТОЛЬКО после HTTP DELETE /player/room (БД уже
   * обнулена). GameManager не трогает БД.
   *
   * @returns GameState (для остальных) или null, если игра удалена
   */
  async handleLeaveRoom(socketId: string): Promise<GameState | null> {
    const binding = this.socketToPlayer.get(socketId)
    if (!binding) return null

    const {roomId, playerId} = binding
    this.socketToPlayer.delete(socketId)
    const game = this.games.get(roomId)

    if (!game) return null

    game.players = game.players.filter(p => p.id !== playerId)

    if (game.players.length === 0) {
      this.games.delete(roomId)
      return null
    }

    // Явный выход из идущей игры → комната возвращается в WAITING,
    // поле и счёт обнуляются (линии хранятся только в памяти).
    if (game.status === EGameStatus.IN_PROGRESS) {
      const freshGame = this.createInitialGameState(roomId, game.roomName, game.maxPlayers, game.boardSize, game.gameType)
      freshGame.players = game.players
      freshGame.activePlayerIndex = 0
      freshGame.status = EGameStatus.WAITING
      this.clearTurnTimer(roomId)
      this.games.set(roomId, freshGame)
      return freshGame
    }

    return game
  }

  /**
   * Мягкое отключение: игрок остаётся в игре с isOnline: false.
   *
   * Используется при socket.disconnect (F5, обрыв сети).
   * Не удаляет игрока — он вернётся через handlePlayerJoin
   * с тем же playerId, и счёт/цвет сохранятся.
   *
   * Удаляет игру из Map, только если все игроки офлайн
   * (обычно не срабатывает при F5, потому что новый socket
   *  приходит раньше, чем старый disconnect — см. race condition).
   *
   * @returns GameState (для io.emit) или null, если сокет не в игре
   */
  async handleDisconnect(socketId: string): Promise<GameState | null> {
    const binding = this.socketToPlayer.get(socketId)
    if (!binding) return null

    const {roomId, playerId} = binding
    this.socketToPlayer.delete(socketId)

    const game = this.games.get(roomId)
    if (!game) return null

    const player = game.players.find(p => p.id === playerId)
    if (!player) return null

    player.isOnline = false

    // Если все отключились — удаляем игру
    const anyOnline = game.players.some(p => p.isOnline)
    if (!anyOnline) {
      this.games.delete(roomId)
      this.clearTurnTimer(roomId)
      return null
    }

    return game
  }

  getState(roomId: string): GameState | null {
    return this.games.get(roomId) ?? null
  }

  /**
   * Обработать ход игрока.
   *
   * Пока не реализовано. Когда будет — план:
   * 1. Проверить, что игра IN_PROGRESS и activePlayerId === socketId.
   * 2. Проверить валидность линии (не проведена, между соседними точками).
   * 3. Добавить линию в horizontalLines/verticalLines.
   * 4. Найти замкнутые клетки — присвоить owner, увеличить score.
   * 5. Если игрок закрыл клетку — ход остаётся у него.
   *    Иначе — activePlayerId = следующий.
   * 6. Проверить конец игры (все линии проведены).
   *
   * Возвращает IMoveResult (дельта) — socket.ts разошлёт через
   * io.emit('move-made', delta). НЕ полный game-state — 10×10
   * слишком большой для каждого хода (~75 КБ).
   */
  async handleMove(roomId: string, lineId: string, socketId: string): Promise<GameState> {
    const {game, player, line} = this.validateMove(roomId, lineId, socketId)

    // Добавляем
    line.ownerId = player.id

    // Проверяем закрытые клетки
    const closedCells = findClosedCells(lineId, game)
    closedCells.forEach(cell => cell.ownerId = player.id)

    // Смена activePlayerIndex
    if (closedCells.length === 0) {
      game.activePlayerIndex = (game.activePlayerIndex + 1) % game.players.length
    }

    // На самом деле проще: игра закончена, если все внутренние линии проведены
    const allInternalLinesDrawn = [...game.horizontalLines, ...game.verticalLines]
      .filter(l => !isBorderLine(l.lineId, game.boardSize))
      .every(l => l.ownerId !== null)

    if (allInternalLinesDrawn || this.hasUnreachableLeader(game)) {
      game.status = EGameStatus.FINISHED
      if (game.gameType === EGameType.BLITZ) game.turnDeadline = 0
      game.winnerId = this.resolveWinner(game.cells, game.players)
      this.clearTurnTimer(roomId)
    } else {
      this.startTurnTimer(game)
    }

    return game
  }

  async handleReset(roomId: string, answer: boolean, playerId: string) {
    const game = this.games.get(roomId)
    if (!game) throw new Error('Game not found')

    if (game.resetVoteRequester === '') throw new Error('No one started a reset vote')

    if (!answer) {
      game.resetVoteYes = []
      game.resetVoteRequester = ''
      return game
    }
    if (game.resetVoteRequester === playerId) throw new Error('Requester cannot vote')

    if (answer) game.resetVoteYes.push(playerId)

    if (game.resetVoteYes.length === game.players.length - 1) {
      const newGame = this.createInitialGameState(roomId, game.roomName, game.maxPlayers, game.boardSize, game.gameType)
      newGame.players = game.players
      newGame.status = EGameStatus.IN_PROGRESS
      this.games.set(roomId, newGame)
      this.startTurnTimer(newGame)
      return newGame
    }

    return game
  }

  async handleSetVoteRequester(roomId: string, playerId: string) {
    const game = this.games.get(roomId)
    if (!game) throw new Error('Game not found')

    game.resetVoteRequester = playerId
    return game
  }

  getRoomIdByPlayerId(playerId: string): string | undefined {
    for (const [roomId, game] of this.games) {
      if (game.players.some(p => p.id === playerId)) return roomId
    }
    return undefined
  }
}
