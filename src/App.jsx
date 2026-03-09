  import { useState } from 'react'
  import Timer from './components/Timer'
  import Board from './components/Board'
  import FinalMessage from './components/FinalMessage'
  import Records from './components/Records'
  import { useGame } from './contexts/GameContext'
  import './App.css'
  import { RecordsProvider } from './contexts/RecordsContext'
  import ConfigPanel from './components/ConfigPanel'

  function App() {
    const [finalMessage, setFinalMessage] = useState({})
    const {resetTimer} = useGame()
    const [boardResetId, setBoardResetId] = useState(0)
    const [mines, setMines] = useState(2)
    const [size, setSize] = useState(8)

    const onShowMessage = (text, type) => {
      setFinalMessage({text, type})
    }

    const handleClickReset = () => {
      // Ocultar Mensaje final
      setFinalMessage({})
      // Reiniciar el contador
      resetTimer()
      // reinicia tablero
      setBoardResetId(prev => prev + 1) 
    }

    const handleSubmit = (fieldValues) => {
      setMines(fieldValues.numberMines)
      setSize(fieldValues.grid)
      
      // Reiniciar todo
      setFinalMessage({})
      resetTimer()  
      setBoardResetId(prev => prev + 1)
    }
  
    return (
      <RecordsProvider>
        {
          Object.keys(finalMessage).length > 0 
            && <FinalMessage onClickReset={handleClickReset} text={finalMessage.text} type={finalMessage.type}/>  
        }
        <h1>Buscaminas</h1>
        <Timer />
        <Board key={boardResetId} size={size} mines={mines} onShowMessage={onShowMessage}/>
        <Records />
        <ConfigPanel onSubmit={handleSubmit} />
      </RecordsProvider>
    )
  }

  export default App
