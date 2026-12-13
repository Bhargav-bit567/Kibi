# Kibi — AI Travel Planner

Kibi is a travel planning web app: discover destinations, plan trips, generate day-by-day itineraries, and manage journeys.

**Live FE (Render):** _(deploy via Render using `render.yaml` — see FE/README.md)_

---

## Repository Structure

```
Kibi/
├── CE1/        # CE1 — Vanilla HTML/CSS/JS frontend + backend API for data storage
├── CE2/        # CE2 — Backend project (Node/Express, MVC structure)
├── FE/         # FE  — React frontend (Vite, converted from CE1)
├── render.yaml # Render deployment config for FE static site
├── TASKS.md
└── README.md
```

---

## CE1 — Vanilla Frontend + Backend API

Original Kibi app in vanilla HTML, CSS, and JavaScript, plus a Node/Express backend for data storage.

**Run:**
```bash
cd CE1/backend
npm install
npm start
# Serves CE1 frontend at http://localhost:3001
# API at http://localhost:3001/api
```

**Key API endpoints:**
- `GET  /api/health`
- `POST /api/auth/register` · `POST /api/auth/login`
- `GET/POST /api/trips` · `GET/PUT/DELETE /api/trips/:id`
- `GET/POST /api/destinations`
- `GET/POST /api/saved-itineraries` · `DELETE /api/saved-itineraries/:id`
- `GET/POST /api/notifications` · `PUT /api/notifications/:id/read`
- `GET /api/admin/stats`

---

## CE2 — Backend (MVC)

Full MVC backend with JWT auth, bcrypt, and a JSON data store.

```
CE2/
├── server.js
└── src/
    ├── app.js
    ├── config/       # DB config
    ├── models/       # user, trip, destination, savedItinerary, notification, ...
    ├── controllers/  # auth, trip, destination, user, notification, ...
    ├── routes/       # /api/* route definitions
    └── middleware/   # auth guard, error handler
```

**Run:**
```bash
cd CE2
npm install
cp .env.example .env   # set JWT_SECRET if needed
npm run dev
# API at http://localhost:4000/api
# Health: GET http://localhost:4000/api/health
```

**All endpoints** (prefix `/api`):
`/auth/register` · `/auth/login` · `/auth/me` · `/users` · `/trips` · `/destinations` · `/saved-itineraries` · `/join-requests` · `/notifications` · `/preferences/:userId` · `/admin/stats`

---

## FE — React Frontend

React 18 + Vite SPA converted from CE1. Matches CE1 design (Tailwind CSS, Material Symbols, glass-panel cards).

**Run locally:**
```bash
cd FE
npm install
npm run dev
# http://localhost:5173
```

**Build:**
```bash
npm run build
# output → FE/dist/
```

**Configure backend URL** via `.env`:
```env
VITE_API_URL=http://localhost:4000/api
```

**Deploy to Render (Static Site):**

1. Go to [render.com](https://render.com) → **New → Blueprint**
2. Connect the GitHub repo (`Bhargav-bit567/Kibi`)
3. Render picks up `render.yaml` automatically and creates the **kibi-fe** static site
4. Add environment variable:
   ```
   VITE_API_URL = https://your-ce2-backend.onrender.com/api
   ```
5. Deploy — the site will be live at a `*.onrender.com` URL

> See [`FE/README.md`](./FE/README.md) for full deployment details.

---

## Running Everything Locally

```bash
# Terminal 1 — CE1 backend
cd CE1/backend && npm install && npm start

# Terminal 2 — CE2 backend
cd CE2 && npm install && npm run dev

# Terminal 3 — React frontend
cd FE && npm install && npm run dev
```

| Service | URL |
|---|---|
| CE1 Backend | http://localhost:3001 |
| CE2 Backend | http://localhost:4000 |
| React FE | http://localhost:5173 |

---

## Notes

- `node_modules/`, `dist/`, and runtime `db.json` files are gitignored.
- CE1 frontend source files are **unchanged** from the original submission.
- CE2 is backend-only (no frontend).
- FE connects to CE2 by default; set `VITE_API_URL` to point elsewhere.
