# 🍔 FoodHub - Food Ordering App

A modern, responsive food ordering application built with React, Vite, HTML, and CSS.

## Features

✨ **Key Features:**
- Browse menu with category filtering
- Add/remove items from cart
- Adjust item quantities
- Detailed checkout form with delivery and payment information
- Order confirmation
- Fully responsive design
- Modern UI with smooth animations

## Project Structure

```
PSPROJECT/
├── src/
│   ├── components/
│   │   ├── Header.jsx        # Navigation header with cart button
│   │   ├── Menu.jsx          # Menu display with category filter
│   │   ├── MenuItem.jsx      # Individual menu item component
│   │   ├── Cart.jsx          # Shopping cart management
│   │   └── Checkout.jsx      # Checkout form and order processing
│   ├── styles/
│   │   ├── index.css         # Global styles
│   │   ├── Header.css        # Header styling
│   │   ├── Menu.css          # Menu and category styling
│   │   ├── MenuItem.css      # Menu item card styling
│   │   ├── Cart.css          # Cart page styling
│   │   ├── Checkout.css      # Checkout page styling
│   │   └── App.css           # App-level animations
│   ├── App.jsx               # Main app component with state management
│   └── main.jsx              # React entry point
├── public/                   # Static assets
├── index.html                # HTML entry point
├── package.json              # Project dependencies
├── vite.config.js            # Vite configuration
└── README.md                 # This file
```

## Tech Stack

- **React 18.2** - UI library
- **Vite 5.0** - Build tool and dev server
- **CSS3** - Styling with modern features
- **JavaScript ES6+** - Modern JavaScript

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd PSPROJECT
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit:
   ```
   http://localhost:5173
   ```

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally

## How to Use

1. **Browse Menu**
   - View all food items or filter by category
   - Click on any category to filter items
   - See item details and prices

2. **Add to Cart**
   - Click "Add to Cart" button on any menu item
   - Item quantity increases if you add the same item again

3. **Manage Cart**
   - Click the cart icon in the header to view your cart
   - Adjust quantities using +/- buttons
   - Remove items as needed
   - See the total price update dynamically

4. **Checkout**
   - Click "Proceed to Checkout"
   - Fill in your personal information
   - Enter delivery address
   - Add payment information
   - Click "Place Order" to complete

5. **Order Confirmation**
   - See success message
   - Cart will be cleared automatically
   - Ready to browse the menu again

## Menu Items

The app comes with 8 pre-loaded food items:
- Burger ($8.99)
- Pizza ($12.99)
- Pasta ($10.99)
- Salad ($7.99)
- Fries ($4.99)
- Chicken Wings ($9.99)
- Soda ($2.99)
- Dessert ($5.99)

You can easily modify the food items in the `App.jsx` file by editing the `foodItems` array.

## Customization

### Add New Menu Items
Edit the `foodItems` array in [src/App.jsx](src/App.jsx):
```javascript
const foodItems = [
  { id: 1, name: 'Item Name', price: 9.99, category: 'Category', description: 'Description' },
  // Add more items...
]
```

### Change Colors
Modify the color variables in CSS files:
- Primary color: `#ff6b35` (orange)
- Secondary color: `#f7931e` (dark orange)
- Background: `#f5f5f5`

### Update Header
Edit the logo and title in [src/components/Header.jsx](src/components/Header.jsx)

## Responsive Design

The app is fully responsive and works great on:
- 📱 Mobile devices (320px and up)
- 📱 Tablets (768px and up)
- 💻 Desktop screens (1024px and up)

## Performance

- Lightning-fast development with Vite HMR
- Optimized build size
- Smooth animations and transitions
- Lazy loading ready

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Future Enhancements

- [ ] User authentication
- [ ] Real payment integration
- [ ] Order history
- [ ] User reviews and ratings
- [ ] Search functionality
- [ ] Favorites/Wishlist
- [ ] Promo codes and discounts
- [ ] Multiple language support

## License

This project is open source and available under the MIT License.

## Author

Created as a modern React learning project with Vite.

---

**Enjoy your food ordering experience! 🍽️**
