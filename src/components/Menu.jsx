import { useState } from 'react'
import MenuItem from './MenuItem'
import '../styles/Menu.css'

function Menu({ items, onAddToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', ...new Set(items.map(item => item.category))]
  
  const filteredItems = selectedCategory === 'All' 
    ? items 
    : items.filter(item => item.category === selectedCategory)

  return (
    <main className="menu">
      <div className="menu-container">
        <div className="category-filter">
          <h3>Categories</h3>
          <div className="category-buttons">
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-items">
          <h2>{selectedCategory === 'All' ? 'All Items' : selectedCategory}</h2>
          <div className="items-grid">
            {filteredItems.map(item => (
              <MenuItem
                key={item.id}
                item={item}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

export default Menu
