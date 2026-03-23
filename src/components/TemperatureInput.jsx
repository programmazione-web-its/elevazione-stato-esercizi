export default function TemperatureInput({ onChange }) {
  // TODO: ricevi scale value come props
  const scale = 'C'
  const value = 0

  const label = scale === 'C' ? 'Celsius' : 'Fahrenheit'
  const icon = scale === 'C' ? '🌡️' : '🔥'

  return (
    <div className='flex flex-col gap-1 w-64'>
      <label className='text-sm font-semibold text-gray-600 uppercase tracking-wide'>
        {icon} {label}
      </label>
      <input
        type='number'
        value={value}
        onChange={(e) => {
          const val = parseFloat(e.target.value)
          if (!isNaN(val)) onChange(val)
        }}
        className='border border-gray-300 rounded-xl px-4 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition'
      />
    </div>
  )
}
