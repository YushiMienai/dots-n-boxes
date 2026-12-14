import {useNavigate} from 'react-router-dom'
import {useMutation} from '@tanstack/react-query'
import {usePlayerStore} from '@stores'
import {emitAck} from '@utils'

/**
 * Вход в комнату — по сокету.
 *
 * Что делает:
 * - emitAck('join-room', {roomId, password}) → сервер:
 *     RoomService.assertPassword (если комната закрытая) →
 *     GameManager.handlePlayerJoin (проверка RoomNotFound/RoomFull,
 *     добавление в GameState.players, bindSocket) →
 *     socket.join(`room:${roomId}`) → io.emit('game-state').
 * - onSuccess: enterRoom(roomId) в playerStore + navigate на /rooms/:id.
 *
 * Источник правды «кто в какой комнате» — GameManager (память),
 * не БД и не localStorage. playerStore.currentRoomId — это лишь
 * клиентское намерение/кэш для UI, сервер его не читает.
 *
 * Ошибки (RoomNotFound, RoomFull, RoomPasswordRequired/Invalid,
 * таймаут ack) приходят как rejected Promise из emitAck и
 * обрабатываются в onError (toast + navigate('/rooms')).
 * emitAck не показывает toast сам — это UI-слой.
 *
 * Пароль не сохраняется в playerStore и не персистится:
 * он нужен только на один вызов join-room.
 */
export const useEnterRoom = () => {
  const enterRoom = usePlayerStore(state => state.enterRoom)
  const navigate = useNavigate()

  return useMutation({
    mutationFn: ({roomId, password}: {roomId: string; password?: string}) => emitAck('join-room', {roomId, password}),
    onSuccess: (_, {roomId}) => {
      enterRoom(roomId)
      navigate(`/rooms/${roomId}`)
    }
  })
}

/**
 * Явный выход из комнаты — по сокету.
 *
 * Что делает:
 * - emitAck('leave-room') → сервер:
 *     socket.leave(`room:${roomId}`) →
 *     GameManager.handleLeaveRoom(socketId) (удаление игрока из
 *     GameState.players; если игра шла — комната возвращается в WAITING;
 *     если игроков не осталось — комната удаляется из RoomService и
 *     GameManager) →
 *     io.emit('game-state') остальным.
 * - onSuccess: leaveRoom() в playerStore + navigate('/rooms').
 *
 * handleLeaveRoom может вернуть null (нет binding в socketToPlayer
 * или игры уже нет в Map). Это не ошибка: сервер всё равно отвечает
 * {success: true}, клиент уходит на /rooms. null означает лишь
 * «нечего рассылать остальным».
 *
 * Явный выход vs закрытие вкладки:
 * - Здесь — явный выход (кнопка «Выйти»): игрок удаляется из
 *   GameState.players и из socketToPlayer.
 * - При закрытии вкладки useLeaveRoom НЕ вызывается; срабатывает
 *   socket.disconnect → GameManager.handleDisconnect (мягкое
 *   отключение: isOnline = false, игрок остаётся в GameState.players,
 *   чтобы вернуться после reconnect с тем же playerId).
 *
 * F5 не ломается: useLeaveRoom не вызывается, GameBoard
 * перемонтируется и снова отправит join-room; handlePlayerJoin
 * найдёт existingPlayer и обновит isOnline.
 *
 * ВАЖНО: leave-room в cleanup useEffect (GameBoard) — отдельный
 * вызов socket.emit('leave-room') без ack. Здесь — осознанный
 * выход пользователя, поэтому нужен ack и обработка результата.
 * Не дублируйте: если кнопка «Выйти» вызывает useLeaveRoom,
 * cleanup не должен слать leave-room повторно (или должен быть
 * идемпотентным — сервер это терпит: нет roomId → {success:true}).
 */
export const useLeaveRoom = () => {
  const leaveRoom = usePlayerStore(state => state.leaveRoom)
  const navigate = useNavigate()

  return useMutation({
    mutationFn: () => emitAck('leave-room'),
    onSuccess: () => {
      leaveRoom()
      navigate('/rooms')
    }
  })
}
