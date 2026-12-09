import {useEffect, useState} from 'react'
import {useGameMoves, useRoomSocket} from '@hooks'
import {GameCanvas, GameCard, GameOverModal, Loader, Page, ResetConfirmModal} from '@components'
import {useAuthStore} from '@stores'

export const GameBoard = () => {
  const {gameState, isLoading, roomId, askResetConfirm, setAskResetConfirm} = useRoomSocket()
  const {makeMove, resetAnswer, resetRequest} = useGameMoves({roomId})
  const [gameOverDismissed, setGameOverDismissed] = useState(false)
  const currentPlayerId = useAuthStore(state => state.id)

  const isFinished = gameState?.status === 'FINISHED'
  const isGameOverOpen = isFinished && !gameOverDismissed

  // Как только партия снова пошла (например, после ресета) —
  // разрешаем показывать окно окончания в следующий раз.
  useEffect(() => {
    if (!isFinished) setGameOverDismissed(false)
  }, [isFinished])

  if (isLoading || !gameState || !roomId) {
    return <Loader title='Загрузка комнаты...' />
  }

  const rival = gameState.players.find(p => p.id !== currentPlayerId)

  const handleRematchConfirm = () => {
    resetAnswer(true)
    setAskResetConfirm(false)
  }

  const handleRematchDecline = () => {
    resetAnswer(false)
    setAskResetConfirm(false)
  }

  return (
    <Page
      title='Матч'
      subtitle={gameState.roomName}
      className='gameboard-card'
    >
      <GameCard
        roomId={roomId}
        gameState={gameState}
        reset={resetRequest}
      />
      <GameCanvas
        gameState={gameState}
        currentPlayer={gameState.players[0]}
        onLineClick={makeMove}
        isMobile={false}
      />
      {/* Если открыт GameOverModal — запрос реванша встраивается в него,
          отдельную модалку не показываем, чтобы не было «модалки над модалкой». */}
      {!isGameOverOpen && (
        <ResetConfirmModal
          isOpen={askResetConfirm}
          onConfirm={handleRematchConfirm}
          onDecline={handleRematchDecline}
        />
      )}
      <GameOverModal
        isOpen={isGameOverOpen}
        gameState={gameState}
        currentPlayerId={currentPlayerId}
        onPlayAgain={resetRequest}
        onClose={() => setGameOverDismissed(true)}
        isRematchRequested={isGameOverOpen && askResetConfirm}
        rematchRequesterName={rival?.name}
        onRematchConfirm={handleRematchConfirm}
        onRematchDecline={handleRematchDecline}
      />
    </Page>
  )
}
