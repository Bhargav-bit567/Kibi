# Kibi - AI Travel Planner

Kibi is a travel planning web app (discover destinations, plan trips, generate itineraries, manage trips).

This repository is organized for evaluation into three folders as required:

## 🚀 Live Demo

**React Frontend (FE) deployed on Render:**
👉 [https://kibi-fe-uy5g.onrender.com](https://kibi-fe-uy5g.onrender.com)

**CE2 Backend API:**
👉 [https://kibi-ce2.onrender.com/api/health](https://kibi-ce2.onrender.com/api/health)

---

## Repository Structure

```
Kibi/
├── CE1/        # Continuous Evaluation 1 (Vanilla project + backend API for data storage)
├── CE2/        # Continuous Evaluation 2 (Backend project, MVC structure)
├── FE/         # Frontend (React conversion of CE1)
├── render.yaml # Render deployment config for FE
├── TASKS.md
└── README.md
```

### CE1 - Vanilla HTML/CSS/JS + Backend API
- Frontend: vanilla HTML, CSS, JavaScript (original Kibi app)
- Backend API for data storage: `CE1/backend` (Node + Express + JSON store)
- Run:
  ```bash
  cd CE1/backend
  npm install
  npm start
  # http://localhost:3001 (serves CE1 frontend + /api endpoints)
  ```

### CE2 - Backend Project (MVC)
- Full backend with MVC structure (`src/models`, `src/controllers`, `src/routes`, `src/middleware`, `src/config`)
- Auth (JWT + bcrypt), trips, destinations, saved itineraries, join requests, notifications, preferences, admin stats
- Run:
  ```bash
  cd CE2
  npm install
  cp .env.example .env   # optional
  npm run dev
  # http://localhost:4000/api/health
  ```

### FE - React Frontend
- React + Vite app converted from the vanilla CE1 frontend
- Connects to CE2 API (`VITE_API_URL`, default `http://localhost:4000/api`)
- Run:
  ```bash
  cd FE
  npm install
  npm run dev
  # http://localhost:5173
  ```

## Quick Verification
- CE1 backend: `GET http://localhost:3001/api/health`
- CE2 backend: `GET http://localhost:4000/api/health`
- FE: `npm run build` passes

## Notes
- `node_modules/`, build output, and runtime `db.json` files are ignored by git.
- CE1 frontend source files are unchanged from the original submission.
- CE2 is backend-only (no frontend).
- FE is deployed as a static site on Render (see `render.yaml`).
