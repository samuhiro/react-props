import { useState } from 'react'
import './App.css'
import "bootstrap/dist/css/bootstrap.css"
import Cart from './components/Cart.jsx'
import Login from './components/Login.jsx'

const translations = {
  it: {
    welcome: "Benvenuto/a",
    guest: "Ospite",
    cartTitle: "Il Tuo Carrello",
    login: "Accedi",
    username: "Nome utente",
    password: "Password",
    nameCol: "Nome",
    priceCol: "Prezzo",
    quantityCol: "Quantità",
    subtotalCol: "Subtotale",
    totalLabel: "Totale:",
  },
  en: {
    welcome: "Welcome",
    guest: "Guest",
    cartTitle: "Your Cart",
    login: "Login",
    username: "Username",
    password: "Password",
    nameCol: "Name",
    priceCol: "Price",
    quantityCol: "Quantity",
    subtotalCol: "Subtotal",
    totalLabel: "Total:",
  },
  es: {
    welcome: "Bienvenido/a",
    guest: "Invitado",
    cartTitle: "Tu Carrito",
    login: "Iniciar sesión",
    username: "Nombre de usuario",
    password: "Contraseña",
    nameCol: "Nombre",
    priceCol: "Precio",
    quantityCol: "Cantidad",
    subtotalCol: "Subtotal",
    totalLabel: "Total:",
  }
}

const initialProducts = [
  { id: 1, name: "Lenovo", price: 500, quantity: 1 },
  { id: 2, name: "MacBook", price: 1200, quantity: 1 },
  { id: 3, name: "Mouse", price: 30, quantity: 1 },
]

function App() {
  const [products, setProducts] = useState(initialProducts)
  const [username, setUsername] = useState("")
  const [lang, setLang] = useState("it")

  const t = translations[lang]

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
      <div style={{ position: "fixed", top: "10px", right: "10px", zIndex: 2000 }} className="btn-group">
        <button className={`btn btn-sm ${lang === 'it' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setLang('it')}>IT</button>
        <button className={`btn btn-sm ${lang === 'en' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setLang('en')}>EN</button>
        <button className={`btn btn-sm ${lang === 'es' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setLang('es')}>ES</button>
      </div>

      <Login onLogin={setUsername} t={t} />
      <h1 className="text-center">{t.welcome} {username || t.guest}!</h1>
      <h2 className="text-center">{t.cartTitle}</h2>

      <Cart
        products={products}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
        t={t}
      />

    </>

  )
}

export default App
