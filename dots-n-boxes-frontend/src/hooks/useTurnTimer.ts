import {useEffect, useState} from 'react'

export const useTurnTimer = (deadline?: number | null) => {
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null)

  useEffect(() => {
    if (!deadline) {
      setSecondsLeft(null)
      return
    }

    const update = () => {
      const diff = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
      setSecondsLeft(diff)
    }

    update()
    const interval = setInterval(update, 250) // 250мс для плавности без пропуска секунд
    return () => clearInterval(interval)
  }, [deadline])

  return secondsLeft
}
