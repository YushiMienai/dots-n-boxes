import {IGameState} from '@types'
import {calculateScores, getPlayerColor} from '@utils'

interface GameOverModalProps {
  isOpen: boolean
  gameState: IGameState
  currentPlayerId: string
  onPlayAgain: () => void
  onClose: () => void
  /** Пришёл запрос реванша от соперника — показываем встроенную панель. */
  isRematchRequested?: boolean
  /** Имя того, кто просит реванш (для текста). */
  rematchRequesterName?: string
  onRematchConfirm?: () => void
  onRematchDecline?: () => void
}

export const GameOverModal = (
  {
    isOpen,
    gameState,
    currentPlayerId,
    onPlayAgain,
    onClose,
    isRematchRequested = false,
    rematchRequesterName = 'Соперник',
    onRematchConfirm,
    onRematchDecline,
  }: GameOverModalProps,
) => {
  if (!isOpen) return null

  const scores = calculateScores(gameState.cells)
  const {winnerId} = gameState
  const isDraw = !winnerId
  const isWinner = winnerId === currentPlayerId

  const title = isDraw ? 'Ничья' : isWinner ? 'Победа' : 'Поражение'
  const emoji = isDraw ? '🤝' : isWinner ? '🏆' : '😔'
  const outcome = isDraw ? 'is-draw' : isWinner ? 'is-win' : 'is-lose'

  // Декор вокруг бейджа: фейерверк при победе, слёзы при поражении, искры при ничьей.
  const decor = isDraw
    ? ['✨', '✨', '✨', '✨']
    : isWinner
      ? ['🎉', '🎊', '🎉', '🎊']
      : ['💧', '💧', '💧', '💧']

  // Две плашки: «вы» и соперник — вместо длинного списка.
  // Порядок фиксирован (вы всегда слева), чтобы глаз не бегал.
  const me = gameState.players.find(p => p.id === currentPlayerId)
  const rival = gameState.players.find(p => p.id !== currentPlayerId)

  const card = (player: typeof me, label: string) => {
    if (!player) return null
    const score = scores[player.id] ?? 0
    const color = getPlayerColor(player.id, gameState.players)
    const isCardWinner = !isDraw && player.id === winnerId

    return (
      <div
        className={`score-chip ${isCardWinner ? 'is-winner' : ''}`}
        style={{'--player-color': color} as React.CSSProperties}
      >
        <span className="score-chip-label">{label}</span>
        <span className="score-chip-score">{score}</span>
        <span className="score-chip-name">{player.name}</span>
      </div>
    )
  }

  return (
    <div className="modal-overlay">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`modal-dialog game-over-dialog ${outcome}`}
      >
        <div className="game-over-badge-wrap mx-auto mb-3">
          {decor.map((symbol, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`game-over-confetti game-over-confetti--${i + 1}`}
            >
              {symbol}
            </span>
          ))}

          <div className="game-over-badge" aria-hidden="true">{emoji}</div>
        </div>

        <h2 className="game-over-title">{title}</h2>

        <div className="game-over-scores">
          {card(me, 'Вы')}
          {card(rival, 'Соперник')}
        </div>

        <div className="modal-actions game-over-actions">
          <button
            type="button"
            onClick={onClose}
            className="modal-btn-decline"
          >
            Закрыть
          </button>

          <button
            type="button"
            onClick={onPlayAgain}
            className="modal-btn-confirm game-over-btn-play"
          >
            Ещё раз
          </button>
        </div>

        {isRematchRequested && (
          <div className="game-over-rematch" role="group" aria-label="Запрос реванша">
            <p className="game-over-rematch-title">Реванш?</p>
            <p className="game-over-rematch-desc">
              <strong>{rematchRequesterName}</strong> предлагает начать партию заново.
              Весь текущий прогресс будет потерян.
            </p>
            <div className="game-over-rematch-actions">
              <button
                type="button"
                onClick={onRematchDecline}
                className="modal-btn-decline"
              >
                Отказаться
              </button>
              <button
                type="button"
                onClick={onRematchConfirm}
                className="modal-btn-confirm"
              >
                Согласиться
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
