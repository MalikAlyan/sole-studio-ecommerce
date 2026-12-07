# Sole Studio — Full-Stack Sneaker Marketplace

A full-stack e-commerce web app for an independent multi-brand sneaker marketplace.
Built with **React (Vite) + Tailwind CSS** on the frontend and **Node.js + Express** on the
backend, with JWT authentication and a lightweight JSON file data store.

> Demo project — not a real store. Payment fields are for show only; no real charges are made.

## ✨ Features

**Storefront**
- Product catalog with search, category/brand filters, sorting, and pagination
- Product detail pages with size selection, quantity picker, and a "spec sheet" (weight, drop,
  cushioning, outsole, SKU) shown as a signature hover overlay on every product card
- Shopping cart with persistent state (localStorage) and live subtotal/shipping/tax calculation
- Multi-step checkout with client-side form validation
- Order confirmation and order history

**Accounts**
- Register / log in with hashed passwords (bcrypt) and JWT-based sessions
- The very first account created on a fresh install automatically becomes an admin (demo convenience)
- Protected routes for authenticated-only and admin-only pages

**Admin dashboard**
- Add, edit, and delete products
- Live inventory table
- View all orders placed across the store

**Design**
- A custom visual identity built around a "blueprint spec sheet" concept: paper backgrounds,
  an ink/blueprint-blue/signal-lime palette, Space Grotesk + JetBrains Mono type, and hand-drawn
  SVG sneaker glyphs recolored per product — no stock photography required
- Fully responsive, keyboard-accessible, respects `prefers-reduced-motion`

## 🧱 Tech stack

| Layer      | Tech |
|------------|------|
| Frontend   | React 18, Vite, React Router v6, Tailwind CSS, Axios |
| Backend    | Node.js, Express, JSON Web Tokens, bcryptjs |
| Data store | JSON files on disk (`server/data/*.json`) — no database setup required |

## 📁 Project structure

```
sole-studio/
├── client/                # React frontend (Vite)
│   └── src/
│       ├── api/           # Axios instance with auth interceptor
│       ├── components/    # Navbar, ProductCard, SneakerGlyph, etc.
│       ├── context/        # AuthContext, CartContext
│       └── pages/          # Home, Shop, ProductDetail, Cart, Checkout, Admin, ...
└── server/                # Express backend
    ├── routes/            # auth.js, products.js, orders.js
    ├── middleware/         # JWT auth + admin guard
    ├── utils/              # JSON file read/write helpers
    └── data/               # products.json, users.json, orders.json
```

## 🚀 Getting started

Requires **Node.js 18+**.

### 1. Backend

```bash
cd server
npm install
cp .env.example .env      # then edit JWT_SECRET to any long random string
npm start                 # runs on http://localhost:5000
```

### 2. Frontend

```bash
cd client
npm install
cp .env.example .env      # defaults already point at http://localhost:5000/api
npm run dev                # runs on http://localhost:5173
```

Open `http://localhost:5173` in your browser. Register an account — the first one created
becomes an admin automatically, giving you access to `/admin`.

### Production build

```bash
cd client
npm run build              # outputs static files to client/dist
```

## 🔌 API overview

| Method | Route                | Auth        | Description |
|--------|----------------------|-------------|--------------|
| POST   | `/api/auth/register` | —           | Create an account |
| POST   | `/api/auth/login`    | —           | Log in, get a JWT |
| GET    | `/api/auth/me`       | User        | Current user profile |
| GET    | `/api/products`      | —           | List products (search/filter/sort/paginate) |
| GET    | `/api/products/:id`  | —           | Product detail + related products |
| POST   | `/api/products`      | Admin       | Create a product |
| PUT    | `/api/products/:id`  | Admin       | Update a product |
| DELETE | `/api/products/:id`  | Admin       | Delete a product |
| POST   | `/api/orders`        | User        | Place an order from the cart |
| GET    | `/api/orders`        | User        | Your own order history |
| GET    | `/api/orders/all`    | Admin       | Every order in the system |

## 📌 Notes for reviewers

This project was built to demonstrate full-stack fundamentals in a self-contained way:
RESTful API design, JWT auth with role-based access control, React state management via
Context, controlled forms with validation, and a cohesive custom UI built from scratch
(no UI kit). The JSON file store keeps the project runnable with zero database setup —
swapping it for MongoDB/PostgreSQL would only require changes inside `server/utils/db.js`
and the route handlers that call it.

## 🌐 Live demo

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/MalikAlyan/sole-studio-ecommerce)

Demo logins:  
Admin: `demo@solestudio.dev` / `Demo123!`

The demo runs on Vercel: the React app is served as static files and the Express API runs as a serverless function. Demo data lives in temporary storage, so changes reset from time to time.

### Deploying it yourself
- **Vercel (free, no card):** import the repo at vercel.com/new and click Deploy. `vercel.json` builds `client/` and serves `api/index.js` (the Express app) as a serverless function.
- **Any Node host (Render, Railway):** `npm run build` then `npm start`. Express serves both the API and the built React app. A `render.yaml` blueprint is included.
