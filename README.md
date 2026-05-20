# CallFlow

CallFlow is a modern SaaS CRM for small and medium call centers. It includes a React/Vite frontend, Express API, PostgreSQL/Prisma data model, JWT auth, role-aware routes, Socket.io realtime events, analytics, lead management, pipeline views, commissions, scripts, notifications, and settings.

## Architecture

```text
CallFlow/
  backend/    Express, Prisma, JWT, Socket.io
  frontend/   React, Vite, Tailwind, Router, Zustand, Recharts
```

## Quick Start

1. Install dependencies:
   ```bash
   npm run install:all
   ```
   On Windows PowerShell, use `npm.cmd` if script execution is disabled:
   ```bash
   npm.cmd install --prefix frontend
   npm.cmd install --prefix backend
   ```
2. Create `backend/.env` from `backend/.env.example` and set `DATABASE_URL` plus `JWT_SECRET`.
3. Prepare the database:
   ```bash
   npm run prisma:push --prefix backend
   npm run seed --prefix backend
   ```
4. Run both apps:
   ```bash
   npm run dev
   ```

Demo users from the seed:

- `admin@callflow.test` / `password123`
- `manager@callflow.test` / `password123`
- `agent@callflow.test` / `password123`

The frontend also includes a demo fallback for those accounts so the UI can be explored before PostgreSQL is connected.

## Local URLs

- Frontend: `http://localhost:5173`
- Backend health: `http://localhost:4000/health`

## Deployment

- Frontend: deploy `frontend` to Vercel and set `VITE_API_URL` to the Render backend URL.
- Backend: deploy `backend` to Render with `npm install`, `npm run prisma:deploy`, and `npm start`.
- Database: create a Neon PostgreSQL database and use its pooled connection string as `DATABASE_URL`.
