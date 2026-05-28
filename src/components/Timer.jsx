import { useEffect, useMemo, useState } from 'react'
import { FaRegClock } from 'react-icons/fa6'

export default function Timer({ onTimeUp, startedAt, timeLimit }) {
  const endAt = useMemo(() => startedAt + timeLimit * 60 * 1000, [
    startedAt,
    timeLimit,
  ])
  const [remaining, setRemaining] = useState(() =>
    Math.max(0, Math.floor((endAt - Date.now()) / 1000)),
  )

  useEffect(() => {
    const interval = window.setInterval(() => {
      const next = Math.max(0, Math.floor((endAt - Date.now()) / 1000))
      setRemaining(next)
      if (next === 0) {
        window.clearInterval(interval)
        onTimeUp()
      }
    }, 1000)

    return () => window.clearInterval(interval)
  }, [endAt, onTimeUp])

  const minutes = String(Math.floor(remaining / 60)).padStart(2, '0')
  const seconds = String(remaining % 60).padStart(2, '0')

  return (
    <div className={`timer ${remaining < 120 ? 'timer-danger' : ''}`}>
      <FaRegClock />
      <span>{minutes}:{seconds}</span>
    </div>
  )
}
