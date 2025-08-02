# 🏪 Store API

A simple backend API built with **Node.js**, **Express**, and **MongoDB** to manage products in a store. This project is part of a fullstack learning journey to practice backend fundamentals and later use **TanStack Query** for frontend interactions.

> 🔧 Built with scalability in mind. Authentication and image upload features will be added in future phases, InshaAllah.

---

## 📌 Features (Planned)

- [x] Connect to MongoDB using Mongoose
- [x] Basic folder structure setup
- [ ] Create and manage product schema
- [ ] Build CRUD routes and controllers
- [ ] Add validation and error handling
- [ ] Integrate frontend using TanStack Query
- [ ] Add User Auth (Phase 2)
- [ ] Add Image Upload (Phase 3)

---

## 📁 Folder Structure (So Far)

```pgsql
store-backend/
├── db/
│ └── connectDB.js
├── models/
├── routes/
├── controllers/
├── middlewares/
├── .env
├── .gitignore
├── server.js
├── package.json
```

## 📦 STEP 2: Install Initial Dependencies

```bash
npm init -y
npm install express mongoose dotenv morgan cors express-async-errors
npm install --save-dev nodemon
```
