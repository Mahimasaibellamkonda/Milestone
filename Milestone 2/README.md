# Aurora Store – React E-Commerce Storefront

Milestone Project 2 · React + Vite + React Router + Context API

**Live URL:** _add your Vercel / Netlify link here_

## Features
- Product listing from Fake Store API (image, title, price, rating) with loading and error states (retry button)
- Product details page `/product/:id`
- Add to cart from cards and details page; cart page with +/− quantity, remove, item totals and grand total
- Live cart badge in navbar; cart persists via localStorage
- Category filter (categories endpoint), search by title, sort by price
- Routing: Home, Product Details, Cart, 404
- Responsive layout (mobile, tablet, desktop); custom `useFetch` hook

## Tech stack
React 18 · Vite · React Router v6 · Context API · plain CSS · Fake Store API

## Setup
```bash
npm install
npm run dev
```
Build: `npm run build`

## Deploy
Vercel: import the repo (`vercel.json` handles routing). Netlify: build `npm run build`, publish `dist` (`public/_redirects` handles routing).

## Screenshots
_Add mobile and desktop screenshots here._

## AI usage note
_Mention where AI helped and confirm you understand every component._
