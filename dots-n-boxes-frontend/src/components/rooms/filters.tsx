import {ROOM_LIMITS} from '../../../../shared/constants.ts'
import {Select} from '../select.tsx'
import {ACCESS_OPTIONS, BOARD_SIZE_OPTIONS, GAME_TYPE_OPTIONS} from '@constants'

interface RoomSelectFilters {
  maxPlayers: string
  boardSize: string
  gameType: string
  accessLevel: string
}

interface RoomFiltersProps {
  searchName: string
  onSearchNameChange: (value: string) => void
  selectFilters: RoomSelectFilters
  onSelectFilterChange: (key: keyof RoomSelectFilters, value: string) => void
  hasActiveFilters: boolean
  onReset: () => void
}

const MAX_PLAYERS_OPTIONS = Array.from(
  {length: ROOM_LIMITS.PLAYERS_MAX - ROOM_LIMITS.PLAYERS_MIN + 1},
  (_, i) => ({
    value: (ROOM_LIMITS.PLAYERS_MIN + i).toString(),
    label: (ROOM_LIMITS.PLAYERS_MIN + i).toString()
  })
)

export const RoomFilters = ({
  searchName,
  onSearchNameChange,
  selectFilters,
  onSelectFilterChange,
  hasActiveFilters,
  onReset,
}: RoomFiltersProps) => {
  return (
    <form role='filter' className='filters'>
      <input
        type='text'
        autoComplete='off'
        name='room-name'
        id='room-name'
        className='input filter-search'
        placeholder='Поиск по названию...'
        value={searchName}
        onChange={(e) => onSearchNameChange(e.target.value)}
      />

      <Select
        title='Поле'
        options={BOARD_SIZE_OPTIONS}
        value={selectFilters.boardSize}
        onChange={(value) => onSelectFilterChange('boardSize', value)}
      />

      <Select
        title='Игроки'
        options={MAX_PLAYERS_OPTIONS}
        value={selectFilters.boardSize}
        onChange={(value) => onSelectFilterChange('maxPlayers', value)}
      />

      <Select
        title='Режим'
        options={GAME_TYPE_OPTIONS}
        value={selectFilters.gameType}
        onChange={(value) => onSelectFilterChange('gameType', value)}
      />

      <Select
        title='Доступ'
        options={ACCESS_OPTIONS}
        value={selectFilters.accessLevel}
        onChange={(value) => onSelectFilterChange('accessLevel', value)}
      />

      <button onClick={onReset} className='filter-reset'>
        Сбросить
      </button>
    </form>
  )
}
