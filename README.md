# 🛒 ShopMart — MERN E-Commerce Application

A full-stack e-commerce web application built with MongoDB, Express, React, and Node.js.

---

## 📁 Project Structure

```
mern-ecommerce/
├── backend/                  ← Node.js + Express server
│   ├── config/
│   │   └── db.js             ← MongoDB connection
│   ├── middleware/
│   │   └── auth.js           ← JWT authentication middleware
│   ├── models/
│   │   ├── User.js           ← User schema (with embedded cart)
│   │   ├── Product.js        ← Product schema
│   │   └── Order.js          ← Order schema
│   ├── routes/
│   │   ├── auth.js           ← Signup & Login APIs
│   │   ├── products.js       ← Products API
│   │   ├── cart.js           ← Cart CRUD APIs
│   │   └── orders.js         ← Order placement API
│   ├── .env                  ← Environment variables
│   ├── seed.js               ← Sample product data seeder
│   └── server.js             ← Main Express server
│
└── frontend/                 ← React application
    ├── public/
    │   └── index.html
    └── src/
        ├── context/
        │   └── AuthContext.js ← Global state (user, cart)
        ├── components/
        │   ├── Navbar.js
        │   ├── ProductCard.js
        │   └── Toast.js
        ├── pages/
        │   ├── HomePage.js   ← Product listing + search + filter
        │   ├── LoginPage.js
        │   ├── SignupPage.js
        │   ├── CartPage.js
        │   └── OrdersPage.js
        ├── styles/
        │   └── global.css
        ├── App.js
        └── index.js
```

---

## ✅ Prerequisites

Make sure these are installed on your computer:

1. **Node.js** (v16 or higher) — https://nodejs.org
2. **MongoDB Community Server** — https://www.mongodb.com/try/download/community
3. **MongoDB Compass** (optional GUI) — https://www.mongodb.com/try/download/compass
4. **Git** (optional)

---

## 🚀 Step-by-Step Setup Instructions

### Step 1 — Start MongoDB

**Windows:**
- Open Services (Win + R → `services.msc`) → Find "MongoDB" → Start
- OR open Command Prompt as Administrator and run:
  ```
  net start MongoDB
  ```

**Mac:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

Verify MongoDB is running by opening MongoDB Compass and connecting to:
```
mongodb://localhost:27017
```

---

### Step 2 — Set Up the Backend

Open a terminal and navigate to the backend folder:

```bash
cd mern-ecommerce/backend
```

Install dependencies:
```bash
npm install
```

The `.env` file is already created. It contains:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/mern_ecommerce
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```
> ⚠️ Change `JWT_SECRET` to a strong random string before deploying.

---

### Step 3 — Seed the Database with Sample Products

Run the seed script to populate 22 sample products:

```bash
npm run seed
```

You should see:
```
✅ Connected to MongoDB
🗑️  Cleared existing products
✅ Inserted 22 products
✅ Database seeded successfully!
```

You can verify in MongoDB Compass — open the `mern_ecommerce` database and check the `products` collection.

---

### Step 4 — Start the Backend Server

```bash
npm run dev
```

You should see:
```
🚀 Server running on http://localhost:5000
✅ MongoDB Connected: localhost
```

Test it by opening: http://localhost:5000
You should see: `{"message":"🛒 MERN E-Commerce API is running!"}`

---

### Step 5 — Set Up the Frontend

Open a **new terminal** (keep backend running) and navigate to the frontend folder:

```bash
cd mern-ecommerce/frontend
```

Install dependencies:
```bash
npm install
```

---

### Step 6 — Start the Frontend

```bash
npm start
```

The app will open automatically at: **http://localhost:3000**

---

## 🎉 The App is Running!

| Page | URL | Access |
|------|-----|--------|
| Home / Products | http://localhost:3000 | Public |
| Login | http://localhost:3000/login | Public |
| Signup | http://localhost:3000/signup | Public |
| Cart | http://localhost:3000/cart | Login required |
| My Orders | http://localhost:3000/orders | Login required |

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/signup | Register new user |
| POST | /api/auth/login | Login & get JWT token |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | Get all products |
| GET | /api/products?search=phone | Search products |
| GET | /api/products?category=Electronics | Filter by category |
| GET | /api/products/:id | Get single product |

### Cart (requires login)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/cart | Get user's cart |
| POST | /api/cart/add | Add item to cart |
| PUT | /api/cart/update | Update item quantity |
| DELETE | /api/cart/remove/:id | Remove item |
| DELETE | /api/cart/clear | Clear entire cart |

### Orders (requires login)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/orders/place | Place order (clears cart) |
| GET | /api/orders | Get user's order history |

---

## 🗄️ MongoDB Collections

### `users`
```json
{
  "_id": "ObjectId",
  "name": "John Doe",
  "email": "john@example.com",
  "password": "hashed_password",
  "cart": [
    {
      "productId": "ObjectId",
      "name": "iPhone 15",
      "price": 1199.99,
      "image": "url",
      "category": "Electronics",
      "quantity": 2
    }
  ],
  "createdAt": "Date"
}
```

### `products`
```json
{
  "_id": "ObjectId",
  "name": "Apple iPhone 15 Pro Max",
  "price": 1199.99,
  "category": "Electronics",
  "image": "https://...",
  "description": "...",
  "rating": 4.8,
  "reviews": 2341
}
```

### `orders`
```json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "items": [...],
  "total": 2399.98,
  "status": "Confirmed",
  "date": "2024-01-15T10:30:00.000Z"
}
```

---

## 🔑 Key Features

- ✅ **User Authentication** — JWT-based signup/login
- ✅ **Persistent Login** — Token stored in localStorage, stays logged in after refresh
- ✅ **Persistent Cart** — Cart saved in MongoDB, restored on re-login
- ✅ **Search** — Search products by name, category, or description
- ✅ **Category Filter** — Filter by Electronics, Clothing, Books, etc.
- ✅ **Add to Cart / Buy Now** — Both redirect to login if not authenticated
- ✅ **Quantity Control** — Increase/decrease quantity in cart
- ✅ **Order Placement** — Cart moves to orders collection on purchase
- ✅ **Order History** — View all past orders with items and total

---

## 🐛 Troubleshooting

**MongoDB not connecting?**
- Make sure MongoDB service is running
- Check that port 27017 is not blocked
- Try connecting manually in Compass with `mongodb://localhost:27017`

**Frontend can't reach backend?**
- Ensure backend is running on port 5000
- The `"proxy": "http://localhost:5000"` in `frontend/package.json` handles this
- Don't run frontend on port 5000

**npm install fails?**
- Delete `node_modules` folder and `package-lock.json`, then run `npm install` again
- Make sure Node.js version is v16+: `node --version`

**Port already in use?**
- Kill the process: `npx kill-port 5000` or `npx kill-port 3000`

---

## 💡 How It All Connects

```
React Frontend (port 3000)
        ↓ axios HTTP requests (proxied)
Express Backend (port 5000)
        ↓ mongoose queries
MongoDB Database (port 27017)
```

1. User signs up → password hashed with bcrypt → saved to `users` collection
2. User logs in → JWT token returned → stored in localStorage + axios headers
3. User adds to cart → POST /api/cart/add → saved in `users.cart` array in MongoDB
4. User refreshes → token from localStorage → cart fetched fresh from MongoDB
5. User places order → cart moves to `orders` collection → cart emptied
