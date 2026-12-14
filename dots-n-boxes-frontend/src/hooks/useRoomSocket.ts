import {useEffect, useState} from 'react'
import {useParams, useNavigate} from 'react-router-dom'
import {toast} from 'react-hot-toast'
import {emitAck, socket} from '@utils'
import {GameState} from '@types'
import {usePlayerStore} from '@stores'
import {SocketError} from '../utils/socketEmit.ts'

export const useRoomSocket = () => {
  const {id: roomId} = useParams<{id: string}>()
  const navigate = useNavigate()
  const leaveRoom = usePlayerStore(state => state.leaveRoom)
  const [gameState, setGameState] = useState<GameState | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [askResetConfirm, setAskResetConfirm] = useState(false)

  useEffect(() => {
    if (!roomId) return

    // 1. Подписка на game-state
    const handleGameState = (state: GameState) => {
      if (state.resetVoteYes.length === 0) setAskResetConfirm(false)
      setGameState(state)
      setIsLoading(false)
    }

    const handleConnect = () => {
      emitAck('join-room', {roomId}).catch((err: Error) => {
        const e = err as SocketError

        if (e.code === 'ROOM_NOT_FOUND') {
          leaveRoom()
          toast.error('Комната больше не существует')
        } else if (e.code === 'ROOM_IS_FULL') {
          toast.error('Комната заполнена')
        } else {
          toast.error(e.message || 'Не удалось войти в комнату')
        }

        navigate('/rooms')
      })
    }

    const handleResetRequest = (state: GameState) => {
      setGameState(state)
      setAskResetConfirm(true)
    }

    socket.on('game-state', handleGameState)
    socket.on('connect', handleConnect)
    socket.on('reset-request', handleResetRequest)

    if (socket.connected) handleConnect()
    else socket.connect()

    // 3. cleanup
    return () => {
      socket.off('game-state', handleGameState)
      socket.off('connect', handleConnect)
      socket.off('reset-request', handleResetRequest)
      emitAck('leave-room')
    }
  }, [roomId, navigate])

  return {gameState, setGameState, isLoading, roomId, askResetConfirm, setAskResetConfirm}
}
