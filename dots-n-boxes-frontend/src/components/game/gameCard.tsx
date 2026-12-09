import { useMemo } from 'react'
import { IGameState, EGameType } from '@types'
import { calculateScores, getPlayerColor } from '@utils'
import { useTurnTimer } from '@hooks'

interface GameCardProps {
  roomId: string
  gameState: IGameState
  reset: () => void
}

export const GameCard = ({ gameState, reset }: GameCardProps) => {
  const scores = useMemo(() => calculateScores(gameState.cells), [gameState.cells])
  const deadline = gameState.gameType === EGameType.BLITZ ? gameState.turnDeadline : null
  const secondsLeft = useTurnTimer(deadline)

  // Подсчёт общего прогресса поля
  // Общее количество клеток (cells — одномерный массив ICell[])
  const totalCells = gameState.cells?.length ?? 0

  const capturedCells = useMemo(() => {
    return Object.values(scores).reduce((sum, val) => sum + val, 0)
  }, [scores])

  const boardProgressPercent = totalCells > 0 ? Math.round((capturedCells / totalCells) * 100) : 0


  return (
    <aside className='game-sidebar'>
      {/* 1. Шапка комнаты */}
      <div className='game-header'>
        <div className='flex flex-col gap-0.5'>
          <span className='text-xs uppercase tracking-wider text-slate-400 font-semibold'>
            {gameState.gameType === EGameType.BLITZ ? '⚡ Блиц' : '♟ Классика'} · Поле {gameState.boardSize ?? 5}×{gameState.boardSize ?? 5}
          </span>
          <div className='text-base font-bold text-slate-900 truncate max-w-45'>
            {gameState.roomName}
          </div>
        </div>

        <button type='button' onClick={reset} className='reset-btn is-confirm'>
          Сбросить
        </button>
      </div>

      {/* 2. Список игроков */}
      <div className='players-list'>
        {gameState.players.map((player, idx) => {
          const isTurn = idx === gameState.activePlayerIndex
          const playerColor = getPlayerColor(player.id, gameState.players)
          const playerScore = scores[player.id] ?? 0
          const scorePercent = totalCells > 0 ? Math.round((playerScore / totalCells) * 100) : 0

          return (
            <div
              key={player.id}
              className={`player-item ${isTurn ? 'is-active' : ''} ${!player.isOnline ? 'is-offline' : ''}`}
              style={{ '--player-color': playerColor } as React.CSSProperties}
            >
              <div className='player-item-top'>
                <div className='player-info'>
                  <span className='color-dot' />
                  <span className='player-name'>{player.name}</span>
                  <span
                    className={`status-dot ${player.isOnline ? 'online' : 'offline'}`}
                    title={player.isOnline ? 'В сети' : 'Не в сети'}
                  />
                </div>

                <div className='flex items-center gap-2.5'>
                  {isTurn && secondsLeft !== null && (
                    <span className={`player-timer ${secondsLeft <= 10 ? 'is-urgent' : ''}`}>
                      00:{String(secondsLeft).padStart(2, '0')}
                    </span>
                  )}

                  <div className='player-score'>
                    <strong>{playerScore}</strong>
                  </div>
                </div>
              </div>

              {/* Полоска доли захваченных клеток */}
              <div className='player-progress-track'>
                <div
                  className='player-progress-fill'
                  style={{ width: `${scorePercent}%`, backgroundColor: playerColor }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* 3. Общий прогресс партии */}
      <div className='game-progress-box'>
        <div className='flex justify-between text-xs font-medium text-slate-600 mb-1.5'>
          <span>Захвачено клеток</span>
          <span>
            <strong className='text-slate-900'>{capturedCells}</strong> / {totalCells}
          </span>
        </div>
        <div className='h-2 w-full rounded-full bg-slate-100 overflow-hidden'>
          <div
            className='h-full rounded-full bg-amber-500 transition-all duration-300'
            style={{ width: `${boardProgressPercent}%` }}
          />
        </div>
      </div>

      {/* 4. Подсказка (скрывается на узких телефонах для экономии места) */}
      <p className='hidden lg:block text-xs leading-relaxed text-slate-500 bg-amber-50/70 border border-amber-200/50 rounded-xl p-3'>
        Замкните четвёртую сторону квадрата, чтобы забрать клетку себе и получить дополнительный ход.
      </p>
    </aside>
  )
}
