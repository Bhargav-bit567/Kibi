# CE1 - Kibi (Vanilla JS) + Backend API for Data Storage

This folder contains the first continuous evaluation project:
- **Frontend:** HTML, CSS, JavaScript (vanilla) travel planner app
- **Backend API:** Node/Express API used for data storage (`backend/`)

## Run frontend only (original behavior)
Open `index.html` directly, or serve this folder with any static server.
The vanilla frontend uses browser localStorage for persistence.

## Run with backend API (data storage)
```bash
cd backend
npm install
npm start
```
Server runs at `http://localhost:3001` and serves the CE1 frontend.

## Backend API endpoints
- `GET /api/health`
- `POST /api/auth/register` , `POST /api/auth/login` , `GET /api/auth/me`
- `GET/POST /api/users` , `GET/PUT/DELETE /api/users/:id`
- `GET/POST /api/trips` , `GET/PUT/DELETE /api/trips/:id`
- `GET/POST /api/saved-itineraries` , `DELETE /api/saved-itineraries/:id`
- `GET/POST /api/join-requests` , `PUT /api/join-requests/:id`
- `GET/POST /api/notifications` , `PUT /api/notifications/:id/read`
- `GET/PUT /api/preferences/:userId`
- `GET/POST /api/destinations`
- `GET /api/admin/stats`

Data is stored in `backend/data/db.json`.
