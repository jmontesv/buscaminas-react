import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GameProvider } from './contexts/GameContext.jsx'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById("root")).render(
  <GameProvider>
    <StrictMode>
      <App />
    </StrictMode>
  </GameProvider>
)
