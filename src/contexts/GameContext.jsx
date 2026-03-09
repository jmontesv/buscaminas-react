import { createContext, useContext, useState } from "react"
import { useTimer } from "../hooks/useTimer"

const GameContext = createContext()

export function GameProvider({ children }) {
  const [isRunning, setIsRunning] = useState(false)
  const [resetId, setResetId] = useState(0)

  // El hook useTimer depende de resetId
  const time = useTimer(resetId, isRunning)

  const startTimer = () => setIsRunning(true)
  const stopTimer = () => setIsRunning(false)
  const resetTimer = () => {
    setIsRunning(false)
    setResetId(prev => prev + 1)
  }

  return (
    <GameContext.Provider value={{ time, startTimer, stopTimer, resetTimer }}>
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  return useContext(GameContext)
}
