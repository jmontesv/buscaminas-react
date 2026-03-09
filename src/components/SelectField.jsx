import "./SelectField.css"


export default function SelectField({label, name, options, onChange, value}) {
  return (
    <>
        <label htmlFor={name}>{label}</label>
        <select name={name} id={name} onChange={onChange} value={value}>
            {
                options.map((option) => (
                    <option key={option.value} value={option.value}>{option.text}</option>
                ))
            }
        </select>
    </>
  )
}
