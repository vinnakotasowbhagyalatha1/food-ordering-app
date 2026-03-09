import { useState } from 'react'
import Header from './components/Header'
import Menu from './components/Menu'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import './styles/App.css'

function App() {
  const [cart, setCart] = useState([])
  const [currentView, setCurrentView] = useState('menu')

  const foodItems = [
    { id: 1, name: 'Burger', price: 8.99, category: 'Main', description: 'Delicious beef burger' },
    { id: 2, name: 'Pizza', price: 12.99, category: 'Main', description: 'Cheese pizza with toppings' },
    { id: 3, name: 'Pasta', price: 10.99, category: 'Main', description: 'Fresh pasta with sauce' },
    { id: 4, name: 'Salad', price: 7.99, category: 'Appetizer', description: 'Fresh garden salad' },
    { id: 5, name: 'Fries', price: 4.99, category: 'Side', description: 'Crispy french fries' },
    { id: 6, name: 'Chicken Wings', price: 9.99, category: 'Main', description: 'Spicy chicken wings' },
    { id: 7, name: 'Soda', price: 2.99, category: 'Beverage', description: 'Cold soft drink' },
    { id: 8, name: 'Dessert', price: 5.99, category: 'Dessert', description: 'Chocolate cake' },
  ]

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id)
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ))
    } else {
      setCart([...cart, { ...item, quantity: 1 }])
    }
  }

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId))
  }

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId)
    } else {
      setCart(cart.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      ))
    }
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  return (
    <div className="app">
      <Header cartCount={getTotalItems()} onCartClick={() => setCurrentView('cart')} />
      
      {currentView === 'menu' && (
        <Menu items={foodItems} onAddToCart={addToCart} />
      )}
      
      {currentView === 'cart' && (
        <Cart 
          items={cart} 
          onRemove={removeFromCart}
          onUpdateQuantity={updateQuantity}
          onCheckout={() => setCurrentView('checkout')}
          onContinueShopping={() => setCurrentView('menu')}
        />
      )}
      
      {currentView === 'checkout' && (
        <Checkout 
          items={cart}
          onBack={() => setCurrentView('cart')}
          onComplete={() => {
            setCart([])
            setCurrentView('menu')
          }}
        />
      )}
    </div>
  )
}

export default App
