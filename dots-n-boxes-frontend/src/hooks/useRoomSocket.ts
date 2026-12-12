import {useEffect, useState} from 'react'
import {useParams, useNavigate} from 'react-router-dom'
import {toast} from 'react-hot-toast'
import {socket} from '@utils'
import {GameState} from '@types'

export const useRoomSocket = () => {
  const {id: roomId} = useParams<{id: string}>()
  const navigate = useNavigate()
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
      // При каждом (пере)подключении — join-room
      socket.emit('join-room', {roomId}, (response: {success: boolean, error?: string}) => {
        if (!response.success) {
          toast.error(response.error || 'Не удалось войти в комнату')
          navigate('/rooms')
        }
      })
    }

    const handleResetRequest = (state: GameState) => {
      console.log(state)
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
      socket.emit('leave-room')
    }
  }, [roomId, navigate])

  return {gameState, setGameState, isLoading, roomId, askResetConfirm, setAskResetConfirm}
}
