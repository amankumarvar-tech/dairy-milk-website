# 🍫 Dairy Milk Backend - MERN Stack API

## Tech Stack
- **Node.js** + **Express.js**
- **MongoDB** + **Mongoose**
- **JWT** Authentication
- **bcryptjs** Password Hashing

---

## ⚙️ Setup & Run

### Step 1 - Install Dependencies
```bash
npm install
```

### Step 2 - Configure .env
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/dairymilk
JWT_SECRET=dairymilk_super_secret_key_2025
JWT_EXPIRE=30d
```

### Step 3 - Seed Sample Products
```bash
node seed.js
```

### Step 4 - Start Server
```bash
# Development (auto-restart)
npm run dev

# Production
npm start
```

Server runs on: **http://localhost:5000**

---

## 📡 API Endpoints

### 🔐 Auth Routes — `/api/auth`
| Method | Endpoint              | Access  | Description        |
|--------|-----------------------|---------|--------------------|
| POST   | /register             | Public  | Register new user  |
| POST   | /login                | Public  | Login user         |
| GET    | /me                   | Private | Get my profile     |
| PUT    | /update               | Private | Update profile     |
| PUT    | /change-password      | Private | Change password    |

### 🍫 Product Routes — `/api/products`
| Method | Endpoint              | Access       | Description           |
|--------|-----------------------|--------------|-----------------------|
| GET    | /                     | Public       | Get all products      |
| GET    | /:id                  | Public       | Get single product    |
| POST   | /                     | Admin        | Create product        |
| PUT    | /:id                  | Admin        | Update product        |
| DELETE | /:id                  | Admin        | Delete product        |
| POST   | /:id/review           | Private      | Add review            |

**Query Params for GET /:**
- `?category=milk-chocolate`
- `?tag=BESTSELLER`
- `?search=silk`
- `?sort=price-low` or `price-high` or `rating`
- `?page=1&limit=10`

### 🛒 Cart Routes — `/api/cart`
| Method | Endpoint              | Access  | Description           |
|--------|-----------------------|---------|-----------------------|
| GET    | /                     | Private | Get my cart           |
| POST   | /add                  | Private | Add item to cart      |
| PUT    | /update/:productId    | Private | Update item quantity  |
| DELETE | /remove/:productId    | Private | Remove item           |
| DELETE | /clear                | Private | Clear entire cart     |

### 📦 Order Routes — `/api/orders`
| Method | Endpoint              | Access  | Description           |
|--------|-----------------------|---------|-----------------------|
| POST   | /                     | Private | Place new order       |
| GET    | /my                   | Private | Get my orders         |
| GET    | /:id                  | Private | Get single order      |
| GET    | /                     | Admin   | Get all orders        |
| PUT    | /:id/status           | Admin   | Update order status   |

### 📬 Contact Routes — `/api/contact`
| Method | Endpoint  | Access  | Description             |
|--------|-----------|---------|-------------------------|
| POST   | /         | Public  | Submit contact form     |
| GET    | /         | Admin   | Get all messages        |
| PUT    | /:id      | Admin   | Update message status   |

---

## 🔑 How to Use Auth (Frontend mein)

```js
// Register
const res = await fetch("http://localhost:5000/api/auth/register", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name, email, password })
});

// Login - Token save karo
const data = await res.json();
localStorage.setItem("token", data.token);

// Protected Route mein token bhejo
const res = await fetch("http://localhost:5000/api/cart", {
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
});
```

---

## 📁 Folder Structure
```
dairy-milk-backend/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── productController.js
│   ├── cartController.js
│   ├── orderController.js
│   └── contactController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── User.js
│   ├── Product.js
│   ├── Cart.js
│   ├── Order.js
│   └── Contact.js
├── routes/
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   ├── orderRoutes.js
│   └── contactRoutes.js
├── .env
├── .gitignore
├── seed.js
├── server.js
└── package.json
```

---

## Order Status Flow
```
placed → confirmed → packed → shipped → delivered
                                      ↘ cancelled
```

## Free Shipping
- Order above ₹499 → FREE shipping
- Order below ₹499 → ₹49 shipping charge
