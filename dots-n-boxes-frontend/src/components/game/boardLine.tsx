import {useRef} from 'react'
import {Line as KonvaLine} from 'react-konva'
import Konva from 'konva'

interface BoardLineProps {
  points: number[] // [x1, y1, x2, y2]
  color: string
  isDrawn: boolean
  onClick?: () => void
}

export const BoardLine = ({points, color, isDrawn, onClick}: BoardLineProps) => {
  const lineRef = useRef<Konva.Line>(null)

  return (
    <KonvaLine
      ref={lineRef}
      points={points}
      stroke={color}
      strokeWidth={isDrawn ? 4 : 2}
      hitStrokeWidth={20}
      perfectDrawEnabled={false}
      onClick={!isDrawn ? onClick : undefined}
      onMouseEnter={(e) => {
        if (isDrawn) return
        const stage = e.target.getStage()
        if (stage) stage.container().style.cursor = 'pointer'
      }}
      onMouseLeave={(e) => {
        const stage = e.target.getStage()
        if (stage) stage.container().style.cursor = 'default'
      }}
    />
  )
}
