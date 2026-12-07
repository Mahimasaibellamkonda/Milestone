# Aurora Store – React E-Commerce Storefront

A responsive e-commerce front end built with React. It fetches real product data from the Fake Store API and lets users browse, search, filter, sort, view product details and manage a shopping cart.

**Milestone Project 2** · React, Vite, React Router and Context API

🔗 **Live demo:** [ADD YOUR VERCEL / NETLIFY LINK HERE](https://your-live-link-here)

💻 **Local development:** http://localhost:5173/ (works on your machine after running `npm run dev`)

---

## Features

### Core
- **Product listing page**: cards with image, title, price and rating, fetched from the API
- **Loading and error states**: spinner while fetching and a friendly message with a "Try again" button if the request fails
- **Product details page** (`/product/:id`): full description, image, category and rating
- **Add to cart** from product cards and from the details page
- **Cart page**: image, title, price and quantity; increase, decrease and remove; item total and grand total
- **Cart badge** in the navbar showing the live item count
- **Routing**: Home, Product Details, Cart and a 404 page
- **Responsive layout** for mobile, tablet and desktop

### Should have
- **Category filter** using the categories endpoint
- **Search** products by title as you type
- **Sort** by price (low to high, high to low)
- **Cart persistence** with localStorage (cart survives a page refresh)
- **Empty cart state** with a "Continue Shopping" link

### Extra
- Custom `useFetch` hook for data fetching, with loading, error and retry handling

---

## Pages and routes

| Route | Page |
| --- | --- |
| `/` | Home / product listing |
| `/product/:id` | Product details |
| `/cart` | Shopping cart |
| `*` | 404 Not Found |

---

## API

Data source: [Fake Store API](https://fakestoreapi.com) (free, no API key).

| Purpose | Endpoint |
| --- | --- |
| All products | `GET /products` |
| Single product | `GET /products/:id` |
| All categories | `GET /products/categories` |
| Products by category | `GET /products/category/:categoryName` |

The cart is managed in React state (Context API) and not on the server.

---

## Tech stack

- **React 18** with functional components and hooks only
- **Vite** build tool
- **React Router v6** for routing
- **Context API** for shared cart state
- **Plain CSS** (no UI libraries), using Grid, Flexbox and media queries
- **Fake Store API** with `fetch`
- **Git / GitHub**, deployed on Vercel / Netlify

---

## Project structure

```
fakestore-react/
├── public/
│   └── _redirects
├── src/
│   ├── components/      Navbar, ProductCard, Rating, StatusMessage
│   ├── context/         CartContext
│   ├── hooks/           useFetch
│   ├── pages/           Home, ProductDetails, Cart, NotFound
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

---

## Setup

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/milestone.git
cd milestone/milestone-2/fakestore-react

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open http://localhost:5173/ in your browser.

Production build:
```bash
npm run build
```

