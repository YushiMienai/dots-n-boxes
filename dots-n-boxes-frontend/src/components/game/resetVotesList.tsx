import {Player} from '@types'
import {useAuthStore} from '@stores'

interface ResetVotesListProps {
  players?: Player[]
  resetVoteYes?: string[]
  requesterId: string
  onConfirm: () => void
  onDecline: () => void
}

export const ResetVotesList = ({
  players = [],
  resetVoteYes = [],
  requesterId,
  onConfirm,
  onDecline
}: ResetVotesListProps) => {
  const currentPlayerId = useAuthStore(state => state.id)
  if (players.length === 0) return null

  return (
    <>
      <ul className='reset-votes-list'>
        {players.filter(p => p.id !== requesterId).map((player) => {
          const isAgreed = resetVoteYes.includes(player.id)

          return (
            <li
              key={player.id}
              className={`reset-vote-item ${isAgreed ? 'is-agreed' : ''}`}
            >
              <span className='reset-vote-name'>
                {player.name}
              </span>
              <span className='reset-vote-status'>
                {isAgreed ? '✅ Согласен' : '⏳ Ожидание...'}
              </span>
            </li>
          )
        })}
      </ul>
      <div className='modal-actions'>
        <button
          type='button'
          onClick={onDecline}
          className='modal-btn-decline'
        >
          Отказаться
        </button>
        {requesterId !== currentPlayerId ?
          <button
            type='button'
            onClick={onConfirm}
            className='modal-btn-confirm'
          >
            Согласиться
          </button>
          :
          null
        }
      </div>
    </>
  )
}
