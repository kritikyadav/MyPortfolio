# 🧑‍💻 Kritik Yadav – Portfolio Website

A full-stack personal portfolio built with **React (Vite)**, **Node.js / Express**, and **PostgreSQL**.

## 🗂️ Project Structure

```
MyPortfolio/
├── client/          # React frontend (Vite)
└── server/          # Node.js + Express API
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm
- PostgreSQL *(optional — required only for contact form to save messages)*

---

### 1. Frontend

```bash
cd client
npm install
npm run dev
```

Opens at → **http://localhost:5173**

---

### 2. Backend

```bash
cd server
npm install
npm run dev
```

Runs at → **http://localhost:5000**

> **Note:** The server starts even if PostgreSQL is not installed. The contact form will return a 503 until you set up the database.

---

### 3. PostgreSQL Setup *(optional)*

1. **Install PostgreSQL** → https://www.postgresql.org/download/windows/
2. Create the database:
   ```bash
   psql -U postgres -c "CREATE DATABASE portfolio_db;"
   ```
3. Run the migration:
   ```bash
   psql -U postgres -d portfolio_db -f server/db/migrations/001_create_contacts.sql
   ```
4. Update `server/.env` with your credentials:
   ```
   DB_PASSWORD=your_actual_password
   ```

---

## 🎨 Tech Stack

| Layer     | Tech                              |
|-----------|-----------------------------------|
| Frontend  | React 18, Vite, CSS (no framework)|
| Backend   | Node.js, Express 4                |
| Database  | PostgreSQL (via `pg` pool)        |
| Security  | Helmet, CORS, express-validator   |

---

## 📁 Environment Variables

**`server/.env`**
```
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=portfolio_db
CLIENT_URL=http://localhost:5173
```

**`client/.env`**
```
VITE_API_URL=http://localhost:5000/api
```

---

*Built with discipline — in code and iron. 💪*
