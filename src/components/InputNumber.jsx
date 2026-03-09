import "./InputNumber.css"


export default function InputNumber({label, name, min = 1, onChange}) {
  return (
    <>
        <label htmlFor={name}>{label}</label>
        <input name={name} id={name} type="number" min={min} onChange={onChange} />
    </>
  )
}
