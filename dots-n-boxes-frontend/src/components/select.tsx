export interface SelectOption {
  value: string
  label: string
}

interface SelectProps {
  title: string
  options: SelectOption[]
  value: string
  onChange: (value: string) => void
  className?: string
}

export const Select = ({title, options, value, onChange}: SelectProps) => {

  return (
    <select
      className='input select'
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value=''>{title}: Все</option>
      {options.map(({value, label}) =>
        <option key={value} value={value}>{label}</option>)}
    </select>
  )
}
