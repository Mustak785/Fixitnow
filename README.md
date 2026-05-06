# FixItNow — Home Repair Service Finder

A full-stack MERN application connecting homeowners with skilled repair technicians.

## Tech Stack
- **Frontend**: React 18 + Vite + Tailwind CSS + React Router v6
- **Backend**: Node.js + Express.js REST API
- **Database**: MongoDB + Mongoose
- **Auth**: JWT + bcryptjs

## Prerequisites
- Node.js 18+
- MongoDB (local or MongoDB Atlas)

---

## Quick Setup

### 1. Clone & Install

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment

Edit `backend/.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/fixitnow
JWT_SECRET=fixitnow_jwt_secret_key_2024_super_secure
NODE_ENV=development
```

### 3. Seed the Database

```bash
cd backend
npm run seed
```

This creates:
- **1 Admin**: `admin@fixitnow.com` / `Admin@123`
- **10 Technicians** (varied specializations)
- **5 Sample Users**: `rahul@example.com` / `User@1234`
- **20 Bookings** with various statuses

### 4. Run the App

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

---

## Credentials

| Role       | Email                    | Password    |
|------------|--------------------------|-------------|
| Admin      | admin@fixitnow.com       | Admin@123   |
| User       | rahul@example.com        | User@1234   |
| Technician | rajan@fixitnow.com       | Tech@1234   |

---

## API Endpoints

### Auth
| Method | Route                   | Access  |
|--------|-------------------------|---------|
| POST   | /api/auth/register      | Public  |
| POST   | /api/auth/login         | Public  |
| GET    | /api/auth/me            | Private |

### Technicians
| Method | Route                         | Access         |
|--------|-------------------------------|----------------|
| GET    | /api/technicians              | Public         |
| GET    | /api/technicians/:id          | Public         |
| POST   | /api/technicians/register     | Public         |
| PUT    | /api/technicians/profile      | Technician     |

### Bookings
| Method | Route                         | Access     |
|--------|-------------------------------|------------|
| POST   | /api/bookings                 | User       |
| GET    | /api/bookings/my              | User       |
| GET    | /api/bookings/technician      | Technician |
| PUT    | /api/bookings/:id/status      | Tech/Admin |
| PUT    | /api/bookings/:id/cancel      | User       |
| POST   | /api/bookings/:id/review      | User       |

### Admin
| Method | Route                              | Access |
|--------|------------------------------------|--------|
| GET    | /api/admin/dashboard               | Admin  |
| GET    | /api/admin/users                   | Admin  |
| DELETE | /api/admin/users/:id               | Admin  |
| GET    | /api/admin/technicians             | Admin  |
| PUT    | /api/admin/technicians/:id/verify  | Admin  |
| DELETE | /api/admin/technicians/:id         | Admin  |
| GET    | /api/admin/bookings                | Admin  |
| PUT    | /api/admin/bookings/:id/status     | Admin  |

---

## Folder Structure

```
fixitnow/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/          ← technician profile images
│   ├── server.js
│   └── seed.js
├── frontend/
│   └── src/
│       ├── api/axios.js
│       ├── components/
│       ├── context/AuthContext.jsx
│       ├── pages/
│       └── App.jsx
└── README.md
```
