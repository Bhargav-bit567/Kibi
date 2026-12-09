# Kibi CE2 - Backend (MVC)

Node.js + Express backend for the Kibi travel planner, structured using MVC.

## Stack
- Express, CORS
- JSON-file data store (`data/db.json`) for portability (no native DB deps)
- JWT auth (`jsonwebtoken`) + password hashing (`bcryptjs`)

## Structure
```
CE2/
  server.js            # entry point
  src/
    app.js             # express app wiring
    config/            # env + db (load/save/seed)
    models/            # data access per resource
    controllers/       # request handlers
    routes/            # route definitions (mounted under /api)
    middleware/        # auth, error handler, validators
  data/db.json         # runtime data (gitignored)
```

## Setup
```bash
cd CE2
npm install
cp .env.example .env   # then edit JWT_SECRET
npm run dev            # or: npm start
```

Server defaults to `http://localhost:4000`. Health check: `GET /api/health`.

## API (all under /api)
- `GET /health`
- `POST /auth/register` `{name,email,password}` -> `{user,token}`
- `POST /auth/login` `{email,password}` -> `{user,token}`
- `GET /auth/me` (Bearer token)
- `GET /users` (admin) | `GET /users/:id` | `PUT /users/:id` | `DELETE /users/:id` (admin)
- `GET /trips?userId=` | `GET /trips/:id` | `POST /trips` | `PUT /trips/:id` | `DELETE /trips/:id`
- `GET /destinations` | `GET /destinations/:id` | `POST /destinations` | `PUT /destinations/:id` | `DELETE /destinations/:id`
- `GET /saved-itineraries?userId=` | `POST /saved-itineraries` | `GET /saved-itineraries/:id` | `DELETE /saved-itineraries/:id`
- `GET /join-requests?tripId=&userId=` | `POST /join-requests` | `PUT /join-requests/:id`
- `GET /notifications?userId=` | `POST /notifications` | `PUT /notifications/:id/read`
- `GET /preferences/:userId` | `PUT /preferences/:userId`
- `GET /admin/stats` (admin)

## Notes
- First registered user is promoted to `admin` (convenience for demo).
- Default destinations are seeded on first run.
- Passwords are hashed with bcryptjs; JWT is returned on register/login.
