import {useEffect, useMemo, useState} from 'react'
import {useNavigate} from 'react-router-dom'
import {useDebounce, useEnterRoom, useRoomsList} from '@hooks'
import {Loader, RoomsEmpty, CreateRoomModal, RoomRow, RoomFilters, Page} from '@components'
import {usePlayerStore} from '@stores'
import {PLUS} from '@svg'
import {EAccessLevel, EGameType, IRoomResponse, RoomSearch} from '@types'

interface RoomSelectFilters {
  maxPlayers: string
  boardSize: string
  gameType: string
  accessLevel: string
}


const INITIAL_SELECT_FILTERS: RoomSelectFilters = {
  maxPlayers: '',
  boardSize: '',
  gameType: '',
  accessLevel: '',
}

export const RoomList = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [searchName, setSearchName] = useState('')
  const [selectFilters, setSelectFilters] = useState<RoomSelectFilters>(INITIAL_SELECT_FILTERS)

  const debouncedName = useDebounce(searchName, 350)

  const handleSelectFilterChange = (key: keyof RoomSelectFilters, value: string) => {
    setSelectFilters((prev) => ({...prev, [key]: value}))
  }

  const filters: RoomSearch = useMemo(() => {
    const params: RoomSearch = {}

    if (debouncedName.trim()) params.name = debouncedName.trim()
    if (selectFilters.maxPlayers !== '') params.maxPlayers = Number(selectFilters.maxPlayers)
    if (selectFilters.boardSize !== '') params.boardSize = Number(selectFilters.boardSize)
    if (selectFilters.gameType !== '') params.gameType = selectFilters.gameType as EGameType
    if (selectFilters.accessLevel !== '') params.accessLevel = selectFilters.accessLevel as EAccessLevel

    return params
  }, [debouncedName, selectFilters])

  const {data: rooms = [], isLoading, isFetching} = useRoomsList(filters)
  const navigate = useNavigate()
  const enterRoom = useEnterRoom()
  const {currentRoomId} = usePlayerStore()

  useEffect(() => {
    if (currentRoomId) {
      navigate(`/rooms/${currentRoomId}`)
    }
  }, [currentRoomId, navigate])

  const resetFilters = () => {
    setSearchName('')
    setSelectFilters(INITIAL_SELECT_FILTERS)
  }

  const hasActiveFilters =
    searchName !== '' ||
    Object.values(selectFilters).some((value) => value !== '')

  if (isLoading) {
    return <Loader title='Загрузка комнат...' />
  }

  const onClickEnter = (room: IRoomResponse, password?: string) => {
    if (room.currentPlayersCount >= room.maxPlayers) return

    if (room.accessLevel === EAccessLevel.PASSWORD) {
      if (!password?.trim()) return
      enterRoom.mutate({roomId: room.id, password})
    } else {
      enterRoom.mutate({roomId: room.id})
    }
  }

  return (
    <>
      <Page
        title='Игровые комнаты'
        subtitle='Присоединяйтесь к игре или создайте свою'
        noSection={true}
        rightPart={
          <button onClick={() => setIsCreateModalOpen(true)} className='btn-primary py-2 px-4'>
            <svg className='w-5 h-5 inline-block mr-2' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d={PLUS} />
            </svg>
            Создать комнату
          </button>
        }
      >
        <RoomFilters
          searchName={searchName}
          onSearchNameChange={setSearchName}
          selectFilters={selectFilters}
          onSelectFilterChange={handleSelectFilterChange}
          hasActiveFilters={hasActiveFilters}
          onReset={resetFilters}
        />

        {rooms.length === 0 ? (
          hasActiveFilters ? (
            <div className='page-empty'>
              <h3 className='page-empty-title'>Ничего не найдено</h3>
              <p className='page-empty-text'>Попробуйте изменить параметры поиска или сбросить фильтры</p>
              <button onClick={resetFilters} className='btn-primary mt-4 py-2 px-4 text-sm'>
                Сбросить фильтры
              </button>
            </div>
          ) : (
            <RoomsEmpty />
          )
        ) : (
          <div className={`rooms-table-wrapper transition-opacity ${isFetching ? 'opacity-60' : 'opacity-100'}`}>
            <table className='rooms-table'>
              <thead>
                <tr>
                  <th>Название</th>
                  <th>Режим</th>
                  <th>Поле</th>
                  <th>Доступ</th>
                  <th>Игроки</th>
                  <th className='text-right'>Действие</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room) => (
                  <RoomRow key={room.id} room={room} onClickEnter={onClickEnter} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Page>
      <CreateRoomModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </>
  )
}
