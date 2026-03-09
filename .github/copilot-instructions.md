# FoodHub - Food Ordering App Copilot Instructions

This is a React-based food ordering application built with Vite, HTML, and CSS.

## Project Overview

- **Framework**: React 18.2
- **Build Tool**: Vite 5.0
- **Styling**: CSS3
- **Type**: Single Page Application (SPA)

## Key Features

- Menu browsing with category filtering
- Shopping cart management
- Checkout process with form validation
- Order confirmation
- Responsive design for all devices

## Component Structure

- **Header**: Navigation and cart display
- **Menu**: Food items with filtering
- **MenuItem**: Individual food item card
- **Cart**: Shopping cart page
- **Checkout**: Checkout form and order processing
- **App**: Main component with state management

## Instructions for AI Assistants

When working with this project:

1. **Code Style**: Use modern ES6+ JavaScript with React hooks
2. **CSS**: Maintain the orange gradient theme (#ff6b35 to #f7931e)
3. **Components**: Keep components modular and reusable
4. **State Management**: Use React hooks (useState) for state
5. **Responsive Design**: Always test on mobile (320px), tablet (768px), and desktop (1024px+)

## Common Tasks

### Adding a New Menu Item
Edit the `foodItems` array in `src/App.jsx`

### Changing the Color Scheme
Update CSS variables in `src/styles/index.css`

### Creating a New Component
1. Create `.jsx` file in `src/components/`
2. Create corresponding `.css` file in `src/styles/`
3. Import and use in `App.jsx` or other components

### Running Development Server
```bash
npm run dev
```

## File Modifications

- **Do not modify**: `package.json` dependencies without discussion
- **Safe to modify**: All component files, CSS files, and App.jsx logic
- **Important**: Keep component structure and props consistent

## Build and Deployment

```bash
npm run build    # Creates production build in dist/
npm run preview  # Preview production build locally
```

## Notes

- The app uses emoji for food images (can be replaced with actual images)
- Checkout form fields are for demo purposes
- No backend integration currently (data is stored in state only)
