export default function ProductList({ products, onAdd }) {
  return (
    <div className='flex flex-col gap-3 w-64'>
      {products?.map((el) => (
        <div key={el.id} className='flex items-center justify-between bg-white rounded-xl shadow px-4 py-3'>
          <div>
            <div className='font-semibold text-gray-800'>{el.name}</div>
            <div className='text-sm text-gray-400'>€ {el.price.toFixed(2)}</div>
          </div>
          <button
            onClick={() => onAdd(el)}
            className='bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-3 py-1 rounded-lg transition'
          >
            + Aggiungi
          </button>
        </div>
      ))}
    </div>
  )
}
