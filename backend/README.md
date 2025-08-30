# Task Manager Backend (Express + MongoDB + JWT)

## Setup
1. `cp .env.example .env` and fill `MONGO_URI` and `JWT_SECRET`
2. `npm install`
3. `npm start`

## Endpoints
- `POST /api/auth/register` { email, password }
- `POST /api/auth/login` { email, password } -> { token }
- `GET /api/tasks` (Bearer token)
- `POST /api/tasks` { title } (Bearer token)
- `PUT /api/tasks/:id` { title?, completed? } (Bearer token)
- `DELETE /api/tasks/:id` (Bearer token)
