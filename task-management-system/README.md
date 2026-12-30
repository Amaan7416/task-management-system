# TaskFlow — MERN Task Management System

A full-stack task manager with a separate `backend/` (Express + MongoDB) and `frontend/` (React + Vite) folder.

## Features
- Register and sign in with hashed passwords and JWT authentication
- Create, edit, delete, and complete tasks
- Search tasks and filter by status / priority
- Due dates, priority labels, task statistics, responsive dashboard
- Protected task API; each user can access only their own tasks

## Folder structure
```text
task-management-system/
├── backend/
│   ├── src/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── styles.css
    ├── .env.example
    └── package.json
```

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas connection string

## Run locally

### 1. Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set:
- `MONGO_URI` — your MongoDB connection string
- `JWT_SECRET` — a long random secret
- `PORT` — optional, defaults to 5000

Then:
```bash
npm run dev
```
API runs at `http://localhost:5000`.

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
```
Copy `.env.example` to `.env` (default API URL is already localhost), then:
```bash
npm run dev
```
Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

## API overview
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (JWT required)
- `GET /api/tasks` (JWT required; supports `q`, `status`, `priority`)
- `POST /api/tasks` (JWT required)
- `PATCH /api/tasks/:id` (JWT required)
- `DELETE /api/tasks/:id` (JWT required)
- `GET /api/health`

## Security notes
Passwords are hashed with bcrypt. JWTs are verified on protected routes. Task queries are scoped to the authenticated user's ID. Configure a strong `JWT_SECRET` and do not commit `.env` files.
