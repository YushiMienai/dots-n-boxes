import { useState } from 'react'
import { EAccessLevel, EGameType, IRoomResponse } from '@types'

interface RoomRowProps {
  room: IRoomResponse
  onClickEnter: (room: IRoomResponse, password?: string) => void
}

const GAME_TYPE_LABELS: Record<EGameType, string> = {
  [EGameType.CLASSIC]: 'Классика',
  [EGameType.BLITZ]: 'Блиц',
}

const ACCESS_LEVEL_LABELS: Record<EAccessLevel, string> = {
  [EAccessLevel.PUBLIC]: 'Открытая',
  [EAccessLevel.PASSWORD]: 'По паролю',
  [EAccessLevel.FRIENDS_ONLY]: 'Для друзей',
  [EAccessLevel.INVITE_ONLY]: 'По приглашению',
}

export const RoomRow = ({ room, onClickEnter }: RoomRowProps) => {
  const [password, setPassword] = useState<string>('')

  const isRoomFull = room.currentPlayersCount >= room.maxPlayers
  const isPasswordRequired = room.accessLevel === EAccessLevel.PASSWORD
  const isEnterDisabled = isRoomFull || (isPasswordRequired && !password.trim())

  const fillPercentage = Math.min((room.currentPlayersCount / room.maxPlayers) * 100, 100)

  return (
    <tr className='rooms-table-row'>
      <td className='rooms-table-cell font-semibold text-gray-900'>
        {room.name}
      </td>

      <td className='rooms-table-cell'>
        <span className='room-badge-neutral'>
          {GAME_TYPE_LABELS[room.gameType] ?? room.gameType}
        </span>
      </td>

      <td className='rooms-table-cell text-gray-600'>
        {room.boardSize}×{room.boardSize}
      </td>

      <td className='rooms-table-cell'>
        <span
          className={[
            'room-badge',
            room.accessLevel === EAccessLevel.PUBLIC ? 'room-badge-public' : 'room-badge-restricted',
          ].join(' ')}
        >
          {ACCESS_LEVEL_LABELS[room.accessLevel] ?? room.accessLevel}
        </span>
      </td>

      <td className='rooms-table-cell'>
        <div className='rooms-table-players'>
          <span className='text-sm font-medium text-gray-900 whitespace-nowrap'>
            {room.currentPlayersCount} <span className='text-gray-400 font-normal'>/ {room.maxPlayers}</span>
          </span>
          <div className='room-card-progress w-20'>
            <div className='room-card-progress-bar' style={{ width: `${fillPercentage}%` }} />
          </div>
        </div>
      </td>

      <td className='rooms-table-cell'>
        <div className='rooms-table-actions'>
          {isPasswordRequired && !isRoomFull && (
            <input
              type='password'
              className='input rooms-table-password'
              placeholder='Пароль'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !isEnterDisabled) {
                  onClickEnter(room, password)
                }
              }}
            />
          )}

          <button
            onClick={() => onClickEnter(room, password)}
            disabled={isEnterDisabled}
            className='btn-primary py-1.5 px-3 text-sm whitespace-nowrap'
          >
            {isRoomFull ? 'Мест нет' : 'Войти'}
          </button>
        </div>
      </td>
    </tr>
  )
}
