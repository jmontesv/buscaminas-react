import Button from "./Button"
import "./FinalMessage.css"

export default function FinalMessage({text, type, onClickReset}) {
  
    return (
    <div className="message-overlay">
        <div className={`message ${type === "win" ? "win" : "loss"}`}>
          {text}
          <Button onClick={onClickReset}>Reiniciar</Button>
        </div>
    </div>
  )
}
