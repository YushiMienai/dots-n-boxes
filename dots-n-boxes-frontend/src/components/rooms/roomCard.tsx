import {useState} from 'react'
import {EAccessLevel, IRoomResponse} from '@types'
import {PLAYERS} from '@svg'

interface RoomCardProps {
  room: IRoomResponse
  onClickEnter: (room: IRoomResponse, password?: string) => void
}

export const RoomCard = ({room, onClickEnter}: RoomCardProps) => {
  const [password, setPassword] = useState<string>('')

  const isRoomFull = room.currentPlayersCount >= room.maxPlayers
  const isPasswordRequired = room.accessLevel === EAccessLevel.PASSWORD

  const isEnterDisabled = isRoomFull || isPasswordRequired && !password?.trim()

  return (
    <div className='page-card room-card'>
      <div className='room-card-header'>
        <h3 className='room-card-title'>{room.name}</h3>
        <span className='room-card-badge'>
          {room.currentPlayersCount}/{room.maxPlayers}
        </span>
      </div>

      <div className='room-card-body'>
        <div className='room-card-players'>
          <svg className='room-card-players-icon' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d={PLAYERS} />
          </svg>
          <span>
            <span className='room-card-players-count'>{room.currentPlayersCount}</span>
            <span className='room-card-players-max'> / {room.maxPlayers}</span> игроков
          </span>
        </div>

        <div className='room-card-progress'>
          <div
            className='room-card-progress-bar'
            style={{width: `${(room.currentPlayersCount / room.maxPlayers) * 100}%`}}
          />
        </div>
      </div>

      {isPasswordRequired && (
        <input
          type='password'
          className='input room-card-password'
          placeholder='Пароль комнаты'
          value={password ?? ''}
          onChange={(e) => setPassword(e.target.value)}
        />
      )}

      <button
        onClick={() => onClickEnter(room, password)}
        disabled={isEnterDisabled}
        className='btn-primary w-full py-2.5 px-4 text-sm mt-auto'
      >
        {isRoomFull ? 'Комната заполнена' : 'Присоединиться'}
      </button>
    </div>
  )
}
