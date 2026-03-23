export default function Controls({ onIncrement, onDecrement }) {
  return (
    <div className='controls flex items-center gap-4'>
      <button
        onClick={onIncrement}
        className='bg-green-200 w-[60px] h-[60px]  cursor-pointer rounded-full text-4xl font-bold leading-[60px] text-center'
      >
        +
      </button>
      <button
        onClick={onDecrement}
        className='bg-purple-200 w-[60px] h-[60px]  cursor-pointer rounded-full text-4xl font-bold leading-[60px] text-center'
      >
        -
      </button>
    </div>
  )
}
