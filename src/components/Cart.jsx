export default function Cart() {
  // TODO: ricevi cartItems come prop

  // Dati di esempio — sostituisci con la prop cartItems
  const cartItems = [
    { id: 1, name: 'Mela', price: 0.5 },
    { id: 2, name: 'Pane', price: 1.2 },
  ]

  const total = cartItems.reduce((sum, a) => sum + a.price, 0)
  return (
    <div
      className='bg-white w-56 p-4 font-mono text-sm shadow-md'
      style={{ borderRadius: '2px 2px 8px 8px' }}
    >
      <div className='text-center font-bold text-base tracking-widest mb-1'>
        SCONTRINO
      </div>
      <div className='text-center text-xs text-gray-400 mb-3'>
        * * * * * * * * * * *
      </div>

      <div className='flex flex-col gap-1 min-h-12'>
        {cartItems.length === 0 && (
          <div className='text-center text-gray-400 text-xs italic'>
            carrello vuoto
          </div>
        )}
        {cartItems?.map((el, i) => (
          <div key={i} className='flex justify-between'>
            <span>{el.name}</span>
            <span>€ {el.price.toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className='border-t border-dashed border-gray-400 mt-3 pt-2 flex justify-between font-bold'>
        <span>TOTALE</span>
        <span>€ {total.toFixed(2)}</span>
      </div>
      <div className='text-center text-xs text-gray-400 mt-3'>
        * * * * * * * * * * *
      </div>
      <div className='text-center text-xs text-gray-400'>GRAZIE!</div>
    </div>
  )
}
