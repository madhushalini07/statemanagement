import { useState } from 'react'

function CounterApp() {
  const [counter, setCounter] = useState(0)

  const increment = () => setCounter((prev) => prev + 1)
  const decrement = () => setCounter((prev) => (prev > 0 ? prev - 1 : 0))

  return (
    <div style={{ border: '1px solid #ccc', padding: 16, borderRadius: 8, marginBottom: 24 }}>
      <h2>Counter</h2>
      <p style={{ fontSize: 24, fontWeight: 600 }}>Value: {counter}</p>
      <div style={{ display: 'flex', gap: 12 }}>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement} disabled={counter === 0}>Decrement</button>
      </div>
    </div>
  )
}

export default CounterApp


