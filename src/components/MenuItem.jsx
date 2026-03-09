import '../styles/MenuItem.css'

function MenuItem({ item, onAddToCart }) {
  return (
    <div className="menu-item">
      <div className="item-image">
        {item.id === 1 && '🍔'}
        {item.id === 2 && '🍕'}
        {item.id === 3 && '🍝'}
        {item.id === 4 && '🥗'}
        {item.id === 5 && '🍟'}
        {item.id === 6 && '🍗'}
        {item.id === 7 && '🥤'}
        {item.id === 8 && '🍰'}
      </div>
      <h3>{item.name}</h3>
      <p className="description">{item.description}</p>
      <div className="item-footer">
        <span className="price">${item.price.toFixed(2)}</span>
        <button 
          className="add-btn"
          onClick={() => onAddToCart(item)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default MenuItem
