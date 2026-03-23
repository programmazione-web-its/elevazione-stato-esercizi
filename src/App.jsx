const products = [
  { id: 1, name: 'Mela', price: 0.5 },
  { id: 2, name: 'Pane', price: 1.2 },
  { id: 3, name: 'Latte', price: 0.9 },
]

function App() {
  // Da Celsius a Fahrenheit
  const toF = (c) => (c * 9) / 5 + 32

  // Da Fahrenheit a Celsius
  const toC = (f) => ((f - 32) * 5) / 9

  return (
    <div className='min-h-screen bg-gray-100 flex flex-col gap-4 items-center justify-center'>
      <div className='bg-white rounded-2xl shadow-lg p-10 flex flex-col items-center gap-6'>
        <h2 className='text-2xl font-bold text-gray-700 tracking-wide'>
          Es. 1 - Contatore condiviso
        </h2>
        <p className='italic'>
          Modifica i due componenti <code>Display</code> e <code>Controls</code>{' '}
          in modo che condividano lo stesso contatore.
          <ul className='list-disc pl-5 my-2'>
            <li>
              <code>Controls</code> mostra due pulsanti e riceve
              <code>onIncrement</code> e <code>onDecrement</code> come props
            </li>
            <li>
              <code>Display</code> riceve una prop <code>count</code> e ne
              mostra il valore.
            </li>
          </ul>
        </p>
        <div>👉 Inserire qui i componenti per l'esercizio 1 👈</div>
      </div>
      <div className='bg-white rounded-2xl shadow-lg p-10 flex flex-col items-center gap-6'>
        <h2 className='text-2xl font-bold text-gray-700 tracking-wide'>
          Es. 2 - Convertitore di temperatura
        </h2>
        <p className='italic'>
          <strong>Due </strong>input, <code>Celsius</code> e{' '}
          <code>Fahrenheit</code> devono rimanere sincronizzati: quando si
          modifica uno, si aggiorna automaticamente anche l'altro.
          <ul className='list-disc pl-5 my-2'>
            <li>
              Modifica il componente <code>TemperatureInput</code> in modo che
              riceva <code>value</code>, <code>scale</code> ("C" o "F") e
              <code>onChange</code> come props
            </li>
            <li>
              in <code>App</code> eleva lo stato e calcola la conversione cone
              le funzioni <code>toF</code> e <code>toC</code> (già presenti)
            </li>
          </ul>
        </p>
        <div className='flex items-center gap-3'>
          👉 Inserire qui i componenti per l'esercizio 2 👈
        </div>
      </div>
      <div className='bg-white rounded-2xl shadow-lg p-10 flex flex-col items-center gap-6'>
        <h2 className='text-2xl font-bold text-gray-700 tracking-wide'>
          Es. 3 - Carrello della spesa
        </h2>
        <p className='italic'>
          Un componente <code>ProductList</code> mostra un elenco di prodotti,
          con un pulsante "Aggiungi" e un componente <code>Cart</code> mostra la
          lista di articoli aggiunti e il totale.
          <ul className='list-disc pl-5 my-2'>
            <li>
              <code>ProductList</code> riceve <code>products</code> e{' '}
              <code>onAdd</code> come props
            </li>
            <li>
              <code>Cart</code> riceve <code>cartItems</code> come prop e mostra
              la lista con il totale
            </li>
            <li>
              Usare l'array di prodotti <code>products</code> presente in cima a
              questo file.
            </li>
          </ul>
        </p>
        <div className='flex items-center gap-3'>
          👉 Inserire qui i componenti per l'esercizio 3 👈
        </div>
      </div>
    </div>
  )
}

export default App
