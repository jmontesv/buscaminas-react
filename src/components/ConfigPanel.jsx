import Button from "./Button"
import InputNumber from "./InputNumber"
import SelectField from "./SelectField"
import "./ConfigPanel.css"
import { useState } from "react"

export default function ConfigPanel({onSubmit}) {
  const [fieldValues, setFieldValues] = useState({
    grid: 8,
    numberMines: 1
  })

  const gridSizeOptions = [
    {text: "8 x 8", value: 8}, 
    {text: "16 x 16", value: 16},
    {text: "32 x 32", value: 32}
  ] 

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(fieldValues)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFieldValues((prevValues) => {
      return {
        ...prevValues,
        [name]: Number(value)
      }
    })
  }
  
  return (
    <div id="configuracion">
        <form onSubmit={handleSubmit}>
            <div>
              <SelectField 
                name="grid" 
                label="Tamaño de cuadrícula" 
                options={gridSizeOptions} 
                onChange={handleChange}
                value={fieldValues.grid}
              /> 
            </div>
            <div>
                <InputNumber
                  name="numberMines" 
                  label="Número de minas" 
                  onChange={handleChange}
                  value={fieldValues.numberMines}
                />
            </div>
            <Button variant="secondary">Iniciar</Button>
        </form>
    </div>
  )
}
