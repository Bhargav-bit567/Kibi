# Kibi FE — React Frontend

React (Vite) frontend for the Kibi travel planning app. Converts the CE1 vanilla HTML/CSS/JS project into a fully functional React SPA that matches CE1's look and feel.

---

## Tech Stack

- **React 18** + **React Router v6**
- **Vite** (build tool + dev server)
- **Tailwind CSS** (via CDN in `index.html`)
- **Material Symbols** (Google icon font)
- Connects to **CE2 backend** (`/api`) via `VITE_API_URL`

---

## Pages

| Route | Page | Description |
|---|---|---|
| `/` | Home | Hero, featured destinations, CTA |
| `/discover` | Discover | Browse & filter destinations |
| `/plan` | Plan Trip | 2-col form with style + interest chips |
| `/itinerary/:id` | Itinerary | Day-by-day plan with save button |
| `/my-trips` | My Trips | Card grid — upcoming & past trips |
| `/trips/:id` | Trip Details | Trip info + join requests |
| `/saved` | Saved Itineraries | Saved plan card grid |
| `/dashboard` | Dashboard | Profile hero + quick actions + stats |
| `/onboarding` | Onboarding | Travel preferences setup |
| `/login` | Login | Split-layout auth form |
| `/signup` | Signup | Split-layout registration form |
| `/about` | About | Team + mission |
| `/admin` | Admin | Admin-only stats panel |

---

## Local Development

```bash
cd FE
npm install
npm run dev
# → http://localhost:5173
```

The app reads `VITE_API_URL` for the backend base URL. Default is `http://localhost:4000/api` (CE2).

Create a `.env` file to override:

```env
VITE_API_URL=http://localhost:4000/api
```

---

## Build

```bash
npm run build
# output → FE/dist/
```

---

## Deploy to Render (Static Site)

### One-click via `render.yaml`

This repo includes a `render.yaml` at the root. Render will auto-detect it.

1. Go to [https://render.com](https://render.com) and sign in.
2. Click **New → Blueprint** and connect your GitHub repo (`Bhargav-bit567/Kibi`).
3. Render reads `render.yaml` and creates the **kibi-fe** static site automatically.
4. Set the environment variable `VITE_API_URL` to your deployed CE2 backend URL, e.g.:
   ```
   https://your-ce2-backend.onrender.com/api
   ```
5. Click **Deploy**.

### Manual setup on Render

If you prefer to configure it manually:

| Setting | Value |
|---|---|
| **Service type** | Static Site |
| **Root directory** | `FE` |
| **Build command** | `npm install && npm run build` |
| **Publish directory** | `dist` |
| **Rewrite rule** | `/* → /index.html` (for SPA routing) |

Add environment variable:
```
VITE_API_URL = https://your-ce2-backend.onrender.com/api
```

> ⚠️ **Important:** Vite bakes `VITE_API_URL` into the bundle at build time. If you change the backend URL after deploying, you must trigger a redeploy.

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `VITE_API_URL` | `http://localhost:4000/api` | CE2 backend API base URL |

---

## Project Structure

```
FE/
├── public/           # Static assets (CE1 CSS, images)
│   ├── css/          # CE1 stylesheets copied here
│   └── assets/       # CE1 images
├── src/
│   ├── api.js        # Fetch wrapper (get/post/put/del)
│   ├── App.jsx       # Router + layout shell
│   ├── main.jsx      # Entry point
│   ├── styles.css    # Component-level CSS
│   ├── context/
│   │   └── AuthContext.jsx   # JWT auth (login/signup/logout)
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── ProtectedRoute.jsx
│   └── pages/        # One file per route
├── index.html        # Loads Tailwind CDN, fonts, CE1 CSS
├── vite.config.js
└── package.json
```
