# Mini E-Commerce App

Hey! This is a mini e-commerce app I built with React. It's basically a product listing page with a shopping cart where you can browse products, filter them, search, and add stuff to your cart.

Made by Prasad Sharad Mitnapure

(Deployed Version Link) - https://a4xpraddy.github.io/Betterway_Assessment_E-Commerce_Website/

## What it does

You can:
- Browse products in a grid layout
- Search for products by name
- Filter by category
- Sort by price (low to high or high to low)
- Add products to cart
- Update quantities in cart
- See total items and price
- Cart saves to localStorage so it persists when you refresh

The products come from the DummyJSON API, so it's all real data but not a real store.

## Getting Started

First, clone this repo or download it. Then:

```bash
npm install
npm start
```

That's it! It'll open on http://localhost:3000

## Project Structure

```
src/
├── components/
│   ├── ProductCard.js
│   └── Cart.js
├── context/
│   └── CartContext.js
├── hooks/
│   └── useDebounce.js
├── services/
│   └── api.js
├── App.js
├── App.css
└── index.js
```

Pretty straightforward structure. Components are separated, cart state is managed with Context API, and I made a custom hook for debouncing the search.

## Tech Stack

- React 18.2.0
- Context API with useReducer for cart management
- Custom debounce hook for search
- Pure CSS (no libraries)
- localStorage for cart persistence

## Features

**Product Listing**
- Shows products in a responsive grid
- Displays name, price, category, stock status
- Add to cart button (disabled if out of stock)

**Filters & Search**
- Search by product name (debounced to avoid too many re-renders)
- Filter by category
- Sort by price
- Clear all filters button

**Shopping Cart**
- Add/remove items
- Update quantities with +/- buttons
- Can't exceed stock limit
- Shows total items and total price
- Saves to localStorage

**Performance Stuff**
- Used React.memo to prevent unnecessary re-renders
- Debounced search input
- Memoized filtering and sorting

**UI/UX**
- Responsive design
- Loading and error states
- Empty states when no products or empty cart
- Handles broken images

## Building for Production

```bash
npm run build
```

This creates an optimized build in the `build` folder.

## Browser Support

Works on all modern browsers - Chrome, Firefox, Safari, Edge.

## Notes

I tried to handle edge cases like missing data, broken images, localStorage errors, etc. The code is pretty clean and readable. I used Context API with useReducer for the cart state management which keeps everything organized.

If you find any bugs or have suggestions, feel free to let me know!
