import {describe, it, expect, vi, beforeEach} from 'vitest'
import {RoomService} from '@services'
import {AppDataSource} from '@database'
import {RoomEntity} from '@entities'
import {RoomNotFound} from '@errors'

type MockRepo = {
  findOne: ReturnType<typeof vi.fn>
  save: ReturnType<typeof vi.fn>
  createQueryBuilder: ReturnType<typeof vi.fn>
}

// Мок QueryBuilder — цепочка методов, каждый возвращает this
type MockQB = {
  leftJoin: ReturnType<typeof vi.fn>
  addSelect: ReturnType<typeof vi.fn>
  groupBy: ReturnType<typeof vi.fn>
  orderBy: ReturnType<typeof vi.fn>
  andWhere: ReturnType<typeof vi.fn>
  getRawAndEntities: ReturnType<typeof vi.fn>
}

let roomRepo: MockRepo
let qb: MockQB

beforeEach(() => {
  qb = {
    leftJoin: vi.fn(),
    addSelect: vi.fn(),
    groupBy: vi.fn(),
    orderBy: vi.fn(),
    andWhere: vi.fn(),
    getRawAndEntities: vi.fn()
  }
  // каждый метод возвращает this для chaining
  qb.leftJoin.mockReturnValue(qb)
  qb.addSelect.mockReturnValue(qb)
  qb.groupBy.mockReturnValue(qb)
  qb.orderBy.mockReturnValue(qb)
  qb.andWhere.mockReturnValue(qb)

  roomRepo = {
    findOne: vi.fn(),
    save: vi.fn(),
    createQueryBuilder: vi.fn().mockReturnValue(qb)
  }

  vi.spyOn(AppDataSource, 'getRepository').mockImplementation(
    (entity: unknown) => {
      if (entity === RoomEntity) return roomRepo as never
      throw new Error('Unexpected repository request')
    }
  )
})

// ===== getList =====

describe('RoomService.getList', () => {
  it('возвращает пустой массив, если комнат нет', async () => {
    qb.getRawAndEntities.mockResolvedValue({entities: [], raw: []})
    const result = await new RoomService().getList({})
    expect(result).toEqual([])
  })

  it('маппит currentPlayersCount из raw (Number) в каждый элемент', async () => {
    const room1 = {id: 'r1', name: 'A', accessLevel: 'public', maxPlayers: 2, boardSize: 10, createdAt: new Date()}
    const room2 = {id: 'r2', name: 'B', accessLevel: 'public', maxPlayers: 4, boardSize: 5, createdAt: new Date()}
    qb.getRawAndEntities.mockResolvedValue({
      entities: [room1, room2],
      // raw-значения приходят строками из Postgres COUNT
      raw: [{currentPlayersCount: '3'}, {currentPlayersCount: '0'}]
    })

    const result = await new RoomService().getList({})

    expect(result).toHaveLength(2)
    expect(result[0]).toEqual({...room1, currentPlayersCount: 3})
    expect(result[1]).toEqual({...room2, currentPlayersCount: 0})
    expect(typeof result[0].currentPlayersCount).toBe('number')
  })

  it('применяет фильтр по name, если он передан', async () => {
    qb.getRawAndEntities.mockResolvedValue({entities: [], raw: []})
    await new RoomService().getList({name: 'MyRoom'})
    expect(qb.andWhere).toHaveBeenCalledWith('room.name = :name', {name: 'MyRoom'})
  })

  it('НЕ применяет фильтр по name, если он не передан', async () => {
    qb.getRawAndEntities.mockResolvedValue({entities: [], raw: []})
    await new RoomService().getList({})
    expect(qb.andWhere).not.toHaveBeenCalled()
  })

  it('всегда строит базовый запрос с группировкой и сортировкой', async () => {
    qb.getRawAndEntities.mockResolvedValue({entities: [], raw: []})
    await new RoomService().getList({})
    expect(roomRepo.createQueryBuilder).toHaveBeenCalledWith('room')
    expect(qb.leftJoin).toHaveBeenCalledWith('room.players', 'player')
    expect(qb.groupBy).toHaveBeenCalledWith('room.id')
    expect(qb.orderBy).toHaveBeenCalledWith('room.createdAt', 'DESC')
  })
})

// ===== getRoom =====

describe('RoomService.getRoom', () => {
  it('бросает RoomNotFound, если комнаты нет', async () => {
    roomRepo.findOne.mockResolvedValue(null)
    await expect(new RoomService().getRoom('missing')).rejects.toBeInstanceOf(RoomNotFound)
  })

  it('возвращает комнату с relations players', async () => {
    const room = {id: 'r1', name: 'A', players: [{id: 'p1'}]}
    roomRepo.findOne.mockResolvedValue(room)
    const result = await new RoomService().getRoom('r1')
    expect(result).toBe(room)
    expect(roomRepo.findOne).toHaveBeenCalledWith({
      where: [{id: 'r1'}],
      relations: {players: true}
    })
  })

  it('не возвращает currentPlayersCount (это агрегат для API, не для game-state)', async () => {
    roomRepo.findOne.mockResolvedValue({id: 'r1', players: []})
    const result = await new RoomService().getRoom('r1')
    expect(result).not.toHaveProperty('currentPlayersCount')
  })
})

// ===== createRoom =====

describe('RoomService.createRoom', () => {
  it('сохраняет комнату и возвращает её с currentPlayersCount = 0', async () => {
    const payload = {name: 'New', maxPlayers: 2, boardSize: 10, accessLevel: 'public', password: null}
    const saved = {id: 'r-new', ...payload, createdAt: new Date()}
    roomRepo.save.mockResolvedValue(saved)

    const result = await new RoomService().createRoom(payload as never)

    expect(roomRepo.save).toHaveBeenCalledWith(payload)
    expect(result).toEqual({...saved, currentPlayersCount: 0})
  })

  it('новая комната всегда имеет 0 игроков', async () => {
    roomRepo.save.mockResolvedValue({id: 'r-new', name: 'X'})
    const result = await new RoomService().createRoom({name: 'X'} as never)
    expect(result.currentPlayersCount).toBe(0)
  })

  it('пробрасывает ошибку репозитория наверх', async () => {
    roomRepo.save.mockRejectedValue(new Error('DB is down'))
    await expect(new RoomService().createRoom({name: 'X'} as never)).rejects.toThrow('DB is down')
  })
})

// ===== getRoomWithPassword =====

describe('RoomService.getRoomWithPassword', () => {
  it('бросает RoomNotFound, если комнаты нет', async () => {
    roomRepo.findOne.mockResolvedValue(null)
    await expect(new RoomService().getRoomWithPassword('missing')).rejects.toBeInstanceOf(RoomNotFound)
  })

  it('запрашивает комнату с явным набором select-полей (включая password)', async () => {
    roomRepo.findOne.mockResolvedValue({id: 'r1', password: 'hash'})
    await new RoomService().getRoomWithPassword('r1')

    expect(roomRepo.findOne).toHaveBeenCalledWith({
      where: {id: 'r1'},
      select: {
        id: true,
        name: true,
        accessLevel: true,
        maxPlayers: true,
        boardSize: true,
        password: true
      }
    })
  })

  it('возвращает комнату вместе с password', async () => {
    const room = {id: 'r1', password: 'secret-hash'}
    roomRepo.findOne.mockResolvedValue(room)
    const result = await new RoomService().getRoomWithPassword('r1')
    expect(result).toBe(room)
    expect(result.password).toBe('secret-hash')
  })
})
