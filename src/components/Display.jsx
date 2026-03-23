export default function Display({ count }) {
  return (
    <div className='text-7xl font-mono font-bold text-indigo-600 w-36 h-36 flex items-center justify-center rounded-full bg-indigo-50 border-4 border-indigo-200'>
      {count}
    </div>
  )
}
