# Task Manager (MERN)

This is a simple Task Manager app that satisfies the internship assignment requirements.

## Features
- User sign-up/login (JWT)
- Add, edit, delete tasks
- Toggle complete status
- MongoDB persistence
- Backend deployable to Render/Heroku/Vercel
- Frontend with Vite + React

## Quickstart

### 1) Backend
```bash
cd backend
cp .env.example .env  # set MONGO_URI and JWT_SECRET
npm install
npm start
```

### 2) Frontend
```bash
cd ../frontend
cp .env.example .env  # set VITE_API_URL to http://localhost:5000/api or your deployed backend /api
npm install
npm run dev
```

## Deploy (Render example)
- Create a new Web Service from your GitHub repo for `/backend`
- Build command: `npm install`
- Start command: `node server.js`
- Add env vars: `MONGO_URI`, `JWT_SECRET`
- Set `VITE_API_URL` in frontend to your deployed backend `/api` and deploy frontend on Vercel/Netlify

## API Test (cURL)
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d '{"email":"test@test.com","password":"123456"}'

# Login
curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d '{"email":"test@test.com","password":"123456"}'

# Use token from login for the rest
```
