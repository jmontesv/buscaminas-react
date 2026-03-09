import { useState, useEffect } from "react"
import { createBoard } from "../utils/createBoard"
import { revealCells } from "../utils/revealCells"
import { showAllMines } from "../utils/showAllMines"
import { reviewVictory } from "../utils/reviewVictory"
import { useGame } from "../contexts/GameContext"
import { useRecords } from "../contexts/RecordsContext";

export function useBoard(size, mines) {
  const [board, setBoard] = useState([])
  const [flagsPlaced, setflagsPlaced ] = useState(0)
  const {startTimer, stopTimer, resetTimer, time} = useGame()
  const {saveRecord} = useRecords()

  useEffect(() => {
    setBoard(createBoard(size, mines))
    // Reiniciar el contador al crear un tablero
    resetTimer() 
  }, [size, mines])

  const cloneBoard = (board) => board.map(row => row.map(cell => ({ ...cell })))

  const revealCell = (row, column, onShowMessage) => {
    startTimer()
    const newBoard = cloneBoard(board)
    const cell = newBoard[row][column]
    if (cell.mine) {
      cell.revealed = true
      //Mostrar todas las minas
      const boardWithMinesRevealed = showAllMines(size, newBoard)
      setBoard([...boardWithMinesRevealed])
      //Mostrar mensaje de que has perdido
      onShowMessage("Has perdido !", "loss")
      // Parar tiempo
      stopTimer()
    }else {
      const revealedBoard = revealCells(row, column, newBoard, size)
      setBoard(revealedBoard)
  
      const haveWon = reviewVictory(size, revealedBoard)
      if (haveWon) {  
        // Mostrar mensaje de que has ganado
        onShowMessage("Has ganado !", "win")
        // Parar termporizador 
        stopTimer()
        // Guardar tiempo en localstorage
        saveRecord(time, size)
      }
    }
  }

  const flagCell = (row, column) => {
    const newBoard = [...board]
    const cell = newBoard[row][column]
    if (cell.revealed) return 

    // Si no hay bandera en la celda y hay menos de 10 banderas colocadas, poner bandera
    if (!cell.flagged && flagsPlaced < 10) {
      cell.flagged = true
      setflagsPlaced((prevFlagsPlaced) => prevFlagsPlaced + 1)
    // Si ya hay una bandera, quitarla
    }else if (cell.flagged) {
      cell.flagged = false
      setflagsPlaced((prevFlagsPlaced) => prevFlagsPlaced - 1)
    }
    setBoard(newBoard)
  }

  return { board, revealCell, flagCell }
}
