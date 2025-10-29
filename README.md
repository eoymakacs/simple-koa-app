# 🪶 Simple Koa API

A lightweight REST API built with **Koa.js** and **SQLite**, demonstrating how to structure a modern Node.js backend using async/await and modular design.

---

## 🧠 Tech Stack

- **Koa.js** – Minimalist and modern web framework by the creators of Express  
- **SQLite** – File-based, lightweight database  
- **ES Modules** – Modern JavaScript syntax  
- **Node.js** – Runtime for backend logic  

---

## 🧩 Project Structure
```plaintext
simple-koa-app/
├── server.js # Main Koa app and routes
├── db.js # SQLite helper functions
├── init-db.js # Database initialization script
├── package.json # Dependencies and scripts
└── README.md
```

---

## ⚙️ Setup & Run

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Initialize database:**
  ```bash
  npm run init-db
  ```

3. **Start the server:**
  ```bash
  npm start
  ```

4. **Access the API:**
  - **Home:** http://localhost:3000
  - **Users:** http://localhost:3000/users

## 🧩 API Endpoints

| Method | Endpoint | Description | Example Response |
|--------|-----------|-------------|------------------|
| **GET** | `/` | Returns a welcome message | `"Hello from Koa!"` |
| **GET** | `/users` | Fetches all users from the database | `[{"id":1,"name":"Alice"},{"id":2,"name":"Bob"}]` |

## 🚀 Deployment

  Deploy easily to:
  - Render, Railway, or Fly.io
  - Any Node.js-compatible hosting

  Production start:
  ```bash
  node server.js
  ```

## 💡 Future Improvements
  - Add POST /users to insert new users
  - Integrate koa-bodyparser for JSON requests
  - Add authentication (JWT middleware)
  - Implement TypeScript version
  - Add unit tests with Jest or Mocha
