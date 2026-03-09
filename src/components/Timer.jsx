import "./Timer.css"
import { useGame } from "../contexts/GameContext"

export default function Timer() {
  const { time } = useGame()

  const hours = String(Math.floor(time / 3600)).padStart(2, "0")
  const minutes = String(Math.floor((time % 3600) / 60)).padStart(2, "0")
  const seconds = String(time % 60).padStart(2, "0")
  
  return (
    <div id="counter">
      <span id="hours">{hours}</span>
      <span>:</span>
      <span id="minutes">{minutes}</span>
      <span>:</span>
      <span id="seconds">{seconds}</span>
    </div>
  )
}
