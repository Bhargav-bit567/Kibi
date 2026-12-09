# Kibi - Evaluation Tasks

Repo: https://github.com/Bhargav-bit567/Kibi.git (branch: `bhargav`)

## Required Structure
- [x] `CE1/` - Vanilla HTML/CSS/JS project + backend API used for data storage
- [x] `CE2/` - Backend project (MVC structure, all API endpoints implemented)
- [x] `FE/`  - React frontend (converted from CE1)

## Issues / Work Items

### CE1
- [x] Move existing vanilla project into `CE1/` (html, css, js, assets)
- [x] Add backend API for data storage inside `CE1/backend/` (Express + JSON store)
- [x] Ensure CE1 static app runs and backend API endpoints work (health check verified)
- [x] Add CE1 README/run instructions

### CE2
- [x] Create MVC backend structure (`src/models`, `src/controllers`, `src/routes`, `src/middleware`, `src/config`)
- [x] Implement models/data store (users, trips, destinations, saved itineraries, join requests, notifications, preferences, activity log)
- [x] Implement auth (register/login/me) with JWT + bcrypt
- [x] Implement CRUD endpoints for all resources
- [x] Add validation/error handling/CORS
- [x] Add .env.example and README

### FE
- [x] Scaffold React (Vite) app in `FE/`
- [x] Implement core pages: Home, Discover, Plan Trip, Itinerary, My Trips, Login/Signup, Dashboard, Onboarding, Saved Itineraries, Trip Details, Admin, About (parity with CE1)
- [x] Connect to backend API (configurable base URL via `VITE_API_URL`)
- [x] Ensure build passes and core flows work (`npm run build` passed)

### Integration / QA
- [x] Verify CE1 backend runs (`/api/health` OK)
- [x] Verify CE2 backend runs (`/api/health` OK)
- [x] Verify FE builds (Vite build passed)
- [x] Update root README with structure and run instructions
- [x] Final cleanup and push to `bhargav`

## Notes
- No deployment. Local run + push only.
- Original app used localStorage; CE1 now also includes a backend API for data storage (`CE1/backend`).
- CE2 provides the full MVC backend API. FE connects to CE2 API (`VITE_API_URL`, default `http://localhost:4000/api`).
- `node_modules/` and runtime `db.json`/`dist/` are gitignored.

### FE parity (update)
- [x] Added missing pages/features to match CE1 flows (onboarding, saved itineraries, trip details/join requests, admin, about)
- [x] FE build verified after parity upgrade

