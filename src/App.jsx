import { useState } from 'react'
import './App.css'
import "bootstrap/dist/css/bootstrap.css"
import Cart from './components/Cart.jsx'
import Login from './components/Login.jsx'

const initialProducts = [
  { id: 1, name: "Lenovo", price: 500, quantity: 1 },
  { id: 2, name: "MacBook", price: 1200, quantity: 1 },
  { id: 3, name: "Mouse", price: 30, quantity: 1 },
]

function App() {
  const [products, setProducts] = useState(initialProducts)
  const [username, setUsername] = useState("")

  function handleIncrease(id) {
    setProducts(prev =>
      prev.map(p => p.id === id ? { ...p, quantity: p.quantity + 1 } : p)
    )
  }

  function handleDecrease(id) {
    setProducts(prev =>
      prev.map(p =>
        p.id === id ? { ...p, quantity: Math.max(1, p.quantity - 1) } : p
      )
    )
  }

  return (
    <>

      <Login onLogin={setUsername} />
      <h1 className="text-center">Benvenuto/a {username || "Ospite"}!</h1>
      <h2 className="text-center">Il Tuo Carrello</h2>

      <Cart
        products={products}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
      />

    </>

  )
}

export default App
