# Kibi FE - React Frontend

React + Vite frontend for the Kibi travel planner (converted from CE1 vanilla).

## Stack
- React 18
- React Router DOM
- Vite

## Setup
```bash
cd FE
npm install
cp .env.example .env   # optional: set VITE_API_URL
npm run dev
```

App runs at `http://localhost:5173` by default.

## Environment
- `VITE_API_URL` - backend API base (default: `http://localhost:4000/api`)

## Pages / Flows
- **Home**: hero + links to Discover/Plan
- **Discover**: lists destinations from `GET /destinations` (falls back to a built-in list if API is down)
- **Plan Trip**: form (destination, dates, budget, travel style) -> `POST /trips` -> navigates to `/itinerary/:id`
- **Itinerary**: loads trip from `GET /trips/:id` and renders a simple day-by-day plan generated from the trip dates
- **My Trips**: lists `GET /trips?userId=` for the logged-in user, allows delete
- **Login / Signup**: stores `{token, user}` in `localStorage` via `AuthContext`
- **Dashboard**: shows user info + trip count (protected)

## Notes
- Auth token is attached as `Authorization: Bearer <token>` by `src/api.js`.
- If the backend is not running, Discover shows fallback destinations and mutating actions will surface an error.
