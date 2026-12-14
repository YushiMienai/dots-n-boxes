import {useMemo} from 'react'
import {Stage, Layer} from 'react-konva'
import {GameState, Line, Player} from '@types'
import {BOARD_SIZE, CANVAS_PADDING, CELL_SIZE, FREE_LINE} from '@config'
import {getPlayerColor} from '@utils'
import {BoardCell} from './boardCell.tsx'
import {BoardLine} from './boardLine.tsx'

interface GameCanvasProps {
  gameState: GameState
  currentPlayer: Player
  onLineClick: (lineId: string) => void
  isMobile: boolean
}

export const GameCanvas = ({gameState, onLineClick}: GameCanvasProps) => {
  const boardSize = gameState.boardSize ?? BOARD_SIZE
  const canvasSize = CELL_SIZE * boardSize

  const renderCells = useMemo(() => gameState.cells.map((cell, idx) => {
    const row = Math.floor(idx / boardSize)
    const col = idx % boardSize
    const ownerColor = cell.ownerId ? getPlayerColor(cell.ownerId, gameState.players) : null

    return (
      <BoardCell
        key={`cell-${idx}`}
        x={col * CELL_SIZE}
        y={row * CELL_SIZE}
        ownerColor={ownerColor}
      />
    )
  }), [gameState.cells, gameState.players, boardSize])

  const renderLines = (lines: Line[], isHorizontal: boolean) => lines.map(({lineId, ownerId}) => {
    const [, a, b] = lineId.split('-')
    const row = isHorizontal ? +a : +b
    const col = isHorizontal ? +b : +a

    const isDrawn = ownerId !== null
    const color = isDrawn ? getPlayerColor(ownerId, gameState.players) : FREE_LINE
    //const strokeWidth = (isDrawn) ? 4 : 2

    const points = isHorizontal
      ? [col * CELL_SIZE, row * CELL_SIZE, (col + 1) * CELL_SIZE, row * CELL_SIZE]
      : [col * CELL_SIZE, row * CELL_SIZE, col * CELL_SIZE, (row + 1) * CELL_SIZE]

    return (
      <BoardLine
        key={lineId}
        points={points}
        color={color}
        isDrawn={isDrawn}
        onClick={() => onLineClick(lineId)}
      />
    )
  })

  return (
    <Stage width={canvasSize + CANVAS_PADDING * 2} height={canvasSize + CANVAS_PADDING * 2}>
      <Layer x={CANVAS_PADDING} y={CANVAS_PADDING}>
        {renderCells}
        {renderLines(gameState.horizontalLines, true)}
        {renderLines(gameState.verticalLines, false)}
      </Layer>
    </Stage>
  )
}
