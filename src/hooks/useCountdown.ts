import { useEffect, useRef, useState } from 'react'

// Counts down from totalSeconds once per second while "active" is true.
// Calls onExpire one time when the time reaches zero.
export function useCountdown(totalSeconds: number, active: boolean, onExpire: () => void): number {
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds)
  const onExpireRef = useRef(onExpire)

  useEffect(() => {
    onExpireRef.current = onExpire
  })

  useEffect(() => {
    if (!active) return
    const timerId = window.setInterval(() => {
      setSecondsLeft((seconds) => seconds - 1)
    }, 1000)
    return () => window.clearInterval(timerId)
  }, [active])

  useEffect(() => {
    if (active && secondsLeft <= 0) {
      onExpireRef.current()
    }
  }, [active, secondsLeft])

  return Math.max(0, secondsLeft)
}
