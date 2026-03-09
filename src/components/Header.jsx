import '../styles/Header.css'

function Header({ cartCount, onCartClick }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>🍔 FoodHub</h1>
          <p>Order Your Favorite Food</p>
        </div>
        <button className="cart-button" onClick={onCartClick}>
          <span className="cart-icon">🛒</span>
          <span className="cart-count">{cartCount}</span>
        </button>
      </div>
    </header>
  )
}

export default Header
