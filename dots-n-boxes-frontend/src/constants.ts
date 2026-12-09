import {EAccessLevel, EGameType} from '@types'

export const ACCESS_OPTIONS: {value: EAccessLevel; label: string; hint: string}[] = [
  {value: EAccessLevel.PUBLIC,       label: 'Публичная',             hint: 'Заходит кто угодно'},
  {value: EAccessLevel.PASSWORD,     label: 'По паролю',             hint: 'Нужен пароль для входа'},
  {value: EAccessLevel.FRIENDS_ONLY, label: 'Только для друзей',     hint: 'Друзья владельца + по инвайту'},
  {value: EAccessLevel.INVITE_ONLY,  label: 'Только по приглашению', hint: 'Вход только по инвайт-ссылке'}
]

export const PLAYER_COUNTS = [2, 3, 4]

export const BOARD_SIZE_OPTIONS = [
  {value: '5', label: '5×5'},
  {value: '10', label: '10×10'}
]

export const GAME_TYPE_OPTIONS = [
  {
    value: EGameType.CLASSIC,
    label: 'Классический',
    hint: 'Игра без ограничения времени на ход',
  },
  {
    value: EGameType.BLITZ,
    label: 'Блиц (15 секунд)',
    hint: 'На каждый ход даётся ровно 15 секунд',
  },
]
