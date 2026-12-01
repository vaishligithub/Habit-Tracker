# HabitSync

HabitSync is a full-stack MERN habit tracker for building routines, tracking check-ins, sharing habits with invite links, and reviewing progress.

## Requirements

- Node.js 18 or newer
- MongoDB running locally or a MongoDB connection string

## Run locally

1. In `backend`, copy `.env.example` to `.env` and set `MONGO_URI` and a private `JWT_SECRET`.
2. Run `npm install` in both `backend` and `frontend`.
3. Start the API with `npm run dev` from `backend`.
4. Start the web app with `npm run dev` from `frontend`.

The API listens on port 5000 and the Vite app on port 5173. Set `VITE_API_URL` in the frontend environment to use a different API URL.

## API

- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `PATCH /api/auth/profile`
- `GET|POST /api/habits`, `GET|PATCH|DELETE /api/habits/:id`, `POST /api/habits/join`
- `POST /api/habits/:id/invite`, `GET /api/habits/:id/members`
- `GET|POST /api/logs/:habitId`, `GET /api/dashboard`, `GET|PATCH /api/notifications`

Authenticated routes use `Authorization: Bearer <token>`. Health check: `GET /api/health`.
