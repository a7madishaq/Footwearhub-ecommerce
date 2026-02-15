# 🛍️ Footwearhub – Full Stack E-Commerce Application

A modern full-stack footwear e-commerce web application built using Next.js (App Router), Prisma ORM, and PostgreSQL.

This project demonstrates authentication, secure API handling, advanced filtering, cart quantity aggregation using raw SQL, and proper server-client architecture separation.

---

## 🚀 Project Overview

Footwearhub is a secure e-commerce platform where users can:

- Register and login
- Add, update, delete their own shoes
- Filter shoes dynamically
- Add items to cart
- View aggregated cart quantities
- Secure all actions with JWT authentication

The project focuses heavily on:

- Clean backend logic
- Secure authentication
- Optimized database queries
- Input validation
- Professional API structure

---

## 🧠 Tech Stack

**Frontend**

- Next.js 14 (App Router)
- React
- Tailwind CSS

**Backend**

- Next.js Route Handlers
- Prisma ORM
- PostgreSQL
- JWT Authentication
- bcryptjs (Password hashing)
- Zod (Validation)

---

## 🔐 Authentication System

- JWT stored in HTTP-Only cookies
- Token expiration: 15 minutes
- Secure cookies in production
- Middleware-based token verification (`verifyToken`)

**Auth Flow:**

1. User registers → Password hashed using bcrypt
2. User logs in → JWT created
3. JWT stored in cookie `accessToken`
4. Protected routes verify token before execution
5. Logout clears cookie

---

## 🛡️ Security Features

- Password hashing with bcrypt (12 rounds)
- JWT expiration
- HTTP-Only cookies
- Secure cookie in production
- User ownership verification before update/delete
- Zod validation
- Controlled enum values for company/category/color

---

## 📈 Advanced Concepts Demonstrated

- Dynamic Prisma filtering
- Raw SQL inside Prisma
- Cookie-based authentication
- Server-side validation
- Secure route handling
- Relational database usage
- Aggregation with GROUP BY
- Ownership-based authorization

---

## 🗂️ API Routes Structure

### 🔑 Authentication
- **POST /api/register**
  - Validates username (min 3 chars)
  - Validates email format
  - Validates password (min 8 chars)
  - Hashes password
  - Prevents duplicate email

- **POST /api/login**
  - Verifies email exists
  - Compares password using bcrypt
  - Generates JWT (15m)
  - Sets HTTP-Only cookie

- **POST /api/logout**
  - Clears accessToken cookie

### 👟 Shoes CRUD
- **GET /api/shoes**
  - Returns all shoes created by authenticated user.

- **POST /api/shoes**
  - Creates new shoe with validation:
    - Image (must be valid URL via Zod)
    - Title
    - Company (Nike, Puma, Adidas, Vans)
    - Category (sneakers, heels, flats, sandals)
    - Color (black, green, white, red, blue)
    - Price fields
    - Ratings
    - Reviews

- **PUT /api/shoes?id=shoeId**
  - Updates shoe (only if belongs to user)

- **DELETE /api/shoes?id=shoeId**
  - Deletes shoe (user ownership verified)

### 🛒 Cart System
- **GET /api/cart**
  - Uses raw SQL query with JOIN + GROUP BY + COUNT()
  - Aggregates quantity of each shoe in cart
  - Returns:
    - Shoe details
    - Quantity count

- **POST /api/cart?id=shoeId**
  - Adds shoe to cart (each insert = 1 quantity)

- **DELETE /api/cart?id=shoeId**
  - Deletes one instance of the shoe from cart

### 🔎 Filtering System
- **POST /api/filter**
  - Supports dynamic filtering by:
    - Category
    - Price range
    - Color
    - Search (title contains)
    - Company
  - If no filters applied → returns all shoes
  - Uses dynamic `where` object construction in Prisma
  - Example price ranges:
    - 0-50
    - 50-100
    - 100-150
    - over-150
  - Case insensitive filtering supported

---

## 🧱 Database Schema (Conceptual)

**User**
- id
- name
- email (unique)
- password

**Shoes**
- id
- img
- title
- company
- category
- color
- prevPrice
- newPrice
- starRating
- reviews
- user_id (relation)

**Cart**
- id
- user_id (relation)
- shoe_id (relation)

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
