# ShopEasy - Mini Ecommerce Frontend

A React-based ecommerce website built with JavaScript and external CSS.

## Project Structure

\`\`\`
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.jsx
│   │   │   └── Header.css
│   │   ├── LoadingSpinner/
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── LoadingSpinner.css
│   │   ├── ProductListing/
│   │   ├── ProductDetail/
│   │   ├── Cart/
│   │   └── Checkout/
│   ├── contexts/
│   │   ├── ProductContext.js
│   │   └── CartContext.js
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
\`\`\`

## Features

- Product listing with search and filtering
- Product detail pages
- Shopping cart management
- Checkout process
- State management with React Context
- API caching
- Responsive design
- External CSS for each component

## Installation

1. Navigate to the frontend directory
2. Install dependencies: `npm install`
3. Start the development server: `npm start`

## Technologies Used

- React 18
- React Router DOM
- JavaScript (ES6+)
- CSS3
- Fake Store API
