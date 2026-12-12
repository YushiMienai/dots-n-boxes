import {Player} from '@types'
import {ResetVotesList} from './resetVotesList.tsx'

interface ResetConfirmModalProps {
  isOpen: boolean
  requester: Player
  onConfirm: () => void
  onDecline: () => void
  players: Player[]
  resetVoteYes: string[]
}

export const ResetConfirmModal = (
  {isOpen, requester, onConfirm, onDecline, players, resetVoteYes}: ResetConfirmModalProps) => {
  if (!isOpen) return null

  return (
    <div className='modal-overlay'>
      <div
        role='dialog'
        aria-modal='true'
        className='modal-dialog'
      >
        <h2 className='modal-title'>
          Сбросить игру?
        </h2>

        <p className='modal-description'>
          <strong>{requester.name}</strong> предлагает начать партию заново. Весь текущий прогресс будет потерян.
        </p>
        <ResetVotesList
          players={players}
          requesterId={requester.id}
          resetVoteYes={resetVoteYes}
          onDecline={onDecline}
          onConfirm={onConfirm}
        />
      </div>
    </div>
  )
}
