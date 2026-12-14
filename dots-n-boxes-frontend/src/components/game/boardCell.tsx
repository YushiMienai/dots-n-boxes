import { useEffect, useRef } from 'react'
import { Rect } from 'react-konva'
import Konva from 'konva'
import { CELL_SIZE, EMPTY_CELL } from '@config'

interface BoardCellProps {
  x: number
  y: number
  ownerColor: string | null
}

export const BoardCell = ({ x, y, ownerColor }: BoardCellProps) => {
  const fillRef = useRef<Konva.Rect>(null)

  useEffect(() => {
    const node = fillRef.current
    if (!node || !ownerColor) return

    node.scale({ x: 0.3, y: 0.3 })
    node.opacity(0)
    node.to({
      scaleX: 1,
      scaleY: 1,
      opacity: 0.3,
      duration: 0.25,
      easing: Konva.Easings.BackEaseOut,
    })
  }, [ownerColor])

  return (
    <>
      {/* Статичная рамка пустой клетки */}
      <Rect
        x={x}
        y={y}
        width={CELL_SIZE}
        height={CELL_SIZE}
        fill={EMPTY_CELL}
        stroke="#E2E8F0"
        strokeWidth={1}
        listening={false}
      />

      {/* Анимированная заливка захваченной клетки */}
      {ownerColor && (
        <Rect
          ref={fillRef}
          x={x + CELL_SIZE / 2}
          y={y + CELL_SIZE / 2}
          offsetX={CELL_SIZE / 2}
          offsetY={CELL_SIZE / 2}
          width={CELL_SIZE}
          height={CELL_SIZE}
          fill={ownerColor}
          opacity={0.3}
          listening={false}
        />
      )}
    </>
  )
}
