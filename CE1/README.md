# Kibi — CE1: AI Travel Planner

A full-stack travel planning web app built with **Vanilla JS** (frontend) and **Node.js / Express** (backend). Users can discover destinations, plan itineraries, find travel companions, and manage trips — all from a clean, animated UI.

---

## Features

- **Home / Landing page** — animated hero sequence with scroll-driven frame playback
- **Authentication** — register, login, and session management (`auth.js`)
- **Onboarding** — preference collection for personalized suggestions
- **Discover** — browse curated destinations (Goa, Manali, Kasol, Rishikesh)
- **Trip Planner** — build day-by-day itineraries with drag-and-drop reordering
- **Saved Itineraries** — persist and revisit planned trips
- **Travel Matching** — find compatible travel companions (`matching.js`)
- **Dashboard** — overview of trips, notifications, and stats
- **Admin Panel** — user management, activity log, and platform stats
- **REST API** — Express backend for persistent data storage

---

## Project Structure

```
CE1/
├── index.html              # Landing page
├── login.html / signup.html
├── onboarding.html
├── discover.html
├── plan-trip.html
├── itinerary.html
├── saved-itinerary.html
├── dashboard.html
├── admin.html
├── about.html
├── css/                    # Stylesheets (Tailwind config, animations, responsive)
├── js/                     # Frontend modules
│   ├── auth.js             # Login / register logic
│   ├── app.js              # App bootstrap
│   ├── home.js             # Landing page interactions
│   ├── planner.js          # Trip planning logic
│   ├── trips.js            # Trip CRUD
│   ├── matching.js         # Companion matching
│   ├── dashboard.js        # Dashboard view
│   ├── admin.js            # Admin panel
│   ├── storage.js          # localStorage abstraction
│   ├── config.js           # App config
│   └── animation/          # Hero frame-sequence animation
├── assets/
│   ├── images/             # Destination photos
│   └── sequences/hero/     # 192 hero animation frames
└── backend/                # Node.js / Express API
    ├── server.js
    ├── package.json
    └── data/db.json        # Auto-generated JSON database
```

---

## Getting Started

### Frontend only (no backend)

Open `index.html` in a browser or serve the folder with any static server:

```bash
npx serve .
```

The frontend falls back to **localStorage** for persistence.

### Full stack (frontend + backend API)

```bash
cd backend
npm install
npm start
```

The server starts at `http://localhost:3001` and also serves the CE1 frontend statically.

---

## Environment Setup

Copy `.env.example` to `.env` and fill in your credentials for OAuth (Google / Apple Sign-In):

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `APPLE_CLIENT_ID` | Apple Service ID |
| `APPLE_TEAM_ID` | Apple Team ID |
| `APPLE_KEY_ID` | Apple Key ID |
| `APPLE_PRIVATE_KEY` | Apple private key (EC) |
| `APPLE_REDIRECT_URI` | Redirect URI (must be HTTPS) |

> **Never commit real secrets.** The `.env` file is git-ignored.

---

## API Reference

Base URL: `http://localhost:3001`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user (Bearer token) |
| GET / POST | `/api/users` | List / create users |
| GET / PUT / DELETE | `/api/users/:id` | Get / update / delete user |
| GET / POST | `/api/destinations` | List / add destinations |
| GET / POST | `/api/trips` | List / create trips |
| GET / PUT / DELETE | `/api/trips/:id` | Get / update / delete trip |
| GET / POST | `/api/saved-itineraries` | List / save itineraries |
| DELETE | `/api/saved-itineraries/:id` | Remove saved itinerary |
| GET / POST | `/api/join-requests` | List / create join requests |
| PUT | `/api/join-requests/:id` | Update join request status |
| GET / POST | `/api/notifications` | List / create notifications |
| PUT | `/api/notifications/:id/read` | Mark notification read |
| GET / PUT | `/api/preferences/:userId` | Get / update user preferences |
| GET | `/api/admin/stats` | Platform-wide stats |

Data is persisted in `backend/data/db.json` (auto-created on first run).

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | HTML5, Tailwind CSS, Vanilla JavaScript |
| Fonts | Inter, Outfit, Caveat (Google Fonts) |
| Icons | Font Awesome 6 |
| Backend | Node.js, Express 4 |
| Database | JSON flat-file (`db.json`) |
| Auth | Bearer token (demo) + Google / Apple OAuth |

---

## License

See [LICENSE](LICENSE).
