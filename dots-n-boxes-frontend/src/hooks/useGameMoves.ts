import {toast} from 'react-hot-toast'
import {emitAck} from '@utils'

interface UseGameMovesProps {
  roomId: string | undefined
}

export const useGameMoves = ({roomId}: UseGameMovesProps) => {
  const makeMove = (lineId: string) => {
    if (!roomId) return
    emitAck('move', {roomId, lineId}).catch((err: Error) => {
      toast.error(err.message)
    })
  }

  const resetRequest = () => {
    if (!roomId) return
    emitAck('reset-request', {roomId}).catch((err: Error) => {
      toast.error(err.message)
    })
  }

  const resetAnswer = (answer: boolean) => {
    if (!roomId) return
    emitAck('reset-answer', {roomId, answer}).catch((err: Error) => {
      toast.error(err.message)
    })
  }

  return {makeMove, resetRequest, resetAnswer}
}
