import { useState, useEffect } from "react"

export function useTimer(resetId, isRunning) {
  const [time, setTime] = useState(0)

  useEffect(() => {
    setTime(0)
  }, [resetId])

  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      setTime(t => t + 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning])

  return time
}

