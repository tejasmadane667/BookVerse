# BookVerse - MERN BookStore Major Project

A full-stack BookStore web application built with MERN stack, Vite and Tailwind CSS.

## Features
- Attractive responsive UI
- Home, Books, Book Details, Cart, Checkout, Payment, Orders, Login, Register, Admin Dashboard pages
- Add to cart, update quantity, remove item
- Demo payment flow
- User authentication with JWT
- MongoDB models for User, Book and Order
- Admin APIs for adding/updating/deleting books
- Search, category filter and sorting

## Tech Stack
Frontend: React + Vite + Tailwind CSS + React Router + Axios
Backend: Node.js + Express.js + MongoDB + Mongoose + JWT

## How to Run

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```
Backend runs on `http://localhost:5000`

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`

## Demo Login
Admin: `admin@bookverse.com` / `admin123`
User: `user@bookverse.com` / `user123`

## MongoDB
Set your MongoDB URL in backend `.env`:
```env
MONGO_URI=mongodb://127.0.0.1:27017/bookverse
JWT_SECRET=bookverse_secret_key
PORT=5000
```

## Note
Payment page is demo/simulation for college project purpose. You can later integrate Razorpay/Stripe.


## If frontend dependency error comes
Run commands from the frontend folder only:

```bash
cd frontend
rmdir /s /q node_modules
del package-lock.json
npm install
npm run dev
```

Required packages are already added in `frontend/package.json`: `lucide-react`, `tailwindcss`, `postcss`, and `autoprefixer`.


## Important install fix
If npm shows ERESOLVE, delete old dependencies and install fresh from inside frontend folder:

```bash
cd frontend
rmdir /s /q node_modules
del package-lock.json
npm install
npm run dev
```

This project uses Vite 5.4.11 with @vitejs/plugin-react 4.3.4 because these versions are compatible.
