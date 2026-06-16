# ITShop - Full Stack MERN E-Commerce Platform

ITShop is a modern full-stack eCommerce web application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). The platform allows customers to browse products, manage carts, place orders, submit reviews, and manage their profiles. It also includes a complete admin dashboard for managing products, orders, and users.

## Features

### Customer Features

* User Registration and Login
* JWT Authentication
* Password Reset via Email
* User Profile Management
* Avatar Upload Support
* Product Browsing
* Product Search
* Product Filtering
* Product Pagination
* Product Reviews and Ratings
* Shopping Cart
* Shipping Information Management
* Order Placement
* Order History
* Order Details
* Invoice Generation
* Secure Checkout Process

### Admin Features

* Admin Dashboard
* Product Management
* Create New Products
* Update Existing Products
* Upload Product Images
* Delete Products
* Order Management
* User Management
* Sales Analytics
* Sales Charts
* Inventory Monitoring

### Additional Features

* Cloudinary Image Uploads
* Redux Toolkit State Management
* RTK Query API Integration
* Protected Routes
* Error Handling Middleware
* Email Notifications
* Payment Processing Integration
* Responsive User Interface

---

# Tech Stack

## Frontend

* React.js
* React Router DOM
* Redux Toolkit
* RTK Query
* Bootstrap
* CSS

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Cloudinary
* Nodemailer

## Database

* MongoDB Atlas

## Deployment

### Frontend

* Vercel

### Backend

* Vercel

### Media Storage

* Cloudinary

---

# Project Structure

```bash
ITShop/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── seeder/
│   └── utils/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── admin/
│       │   ├── Auth/
│       │   ├── cart/
│       │   ├── charts/
│       │   ├── invoice/
│       │   ├── layout/
│       │   ├── order/
│       │   ├── product/
│       │   ├── review/
│       │   ├── routes/
│       │   └── user/
│       │
│       ├── redux/
│       │   ├── API/
│       │   └── features/
│       │
│       └── constants/
│
└── README.md
```

---

# Database Models

## User

Stores user information including:

* Name
* Email
* Password
* Avatar
* Role (User/Admin)

## Product

Stores product information including:

* Product Name
* Description
* Price
* Stock
* Category
* Images
* Ratings
* Reviews

## Order

Stores order information including:

* User Information
* Shipping Details
* Order Items
* Payment Status
* Order Status
* Pricing Information

---

# Installation

## Clone Repository

```bash
git clone https://github.com/zahoor-khan178/ITShop.git

cd ITShop
```

---

# Backend Setup

Navigate to backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside:

```bash
backend/config/config.env
```

Example configuration:

```env
PORT=5000

DB_LOCAL_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
JWT_EXPIRES_TIME=7d

COOKIE_EXPIRES_TIME=7

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_EMAIL=your_email@gmail.com
SMTP_PASSWORD=your_email_password

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

STRIPE_SECRET_KEY=your_stripe_secret_key

FRONTEND_URL=http://localhost:3000
```

Start backend server:

```bash
npm start
```

or

```bash
npm run dev
```

---

# Frontend Setup

Navigate to frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm start
```

Application will run on:

```bash
http://localhost:3000
```

---

# Seed Database

The project contains a database seeder.

Run:

```bash
node backend/seeder/seeder.js
```

This will populate MongoDB with sample product data.

---

# API Modules

### Authentication API

* Register User
* Login User
* Logout User
* Forgot Password
* Reset Password
* Update Password

### Product API

* Get Products
* Get Product Details
* Search Products
* Filter Products
* Create Product
* Update Product
* Delete Product

### Order API

* Create Order
* Get My Orders
* Get Order Details
* Update Order Status

### Review API

* Add Review
* Update Review
* Delete Review

### Payment API

* Process Payments
* Confirm Orders

---

# Available Scripts

## Backend

```bash
npm start
npm run dev
```

## Frontend

```bash
npm start
npm run build
```

---

# Deployment

## Deploy Backend on Render

1. Push code to GitHub.
2. Create a Render Web Service.
3. Connect GitHub repository.
4. Set root directory to:

```bash
backend
```

5. Add environment variables.
6. Deploy.

---

## Deploy Frontend on Vercel

1. Import repository into Vercel.
2. Set root directory:

```bash
frontend
```

3. Add environment variables if required.
4. Deploy.

Update backend environment variable:

```env
FRONTEND_URL=https://your-vercel-app.vercel.app
```

---

# Security Features

* JWT Authentication
* Protected Routes
* Role-Based Authorization
* Password Encryption
* Secure Cookies
* Input Validation
* Error Handling Middleware

---

# Future Improvements

* Wishlist Feature
* Coupon System
* Multi-Vendor Support
* Product Recommendations
* Real-Time Notifications
* Advanced Analytics Dashboard
* Multiple Payment Gateways

---

# Author

### Zahoor Khan

GitHub:
https://github.com/zahoor-khan178

