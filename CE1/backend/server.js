// Core dependencies
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3001;
const DB_PATH = path.join(__dirname, 'data', 'db.json');
const CLIENT_DIR = path.join(__dirname, '..');

app.use(cors());
app.use(express.json({ limit: '2mb' }));

function uid(prefix = 'id') {
  return `${prefix}_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
}

function defaultDb() {
  return {
    users: [],
    trips: [],
    destinations: [
      { id: 'dest_1', name: 'Goa', country: 'India', image: 'assets/images/dest-goa.jpg', description: 'Beaches, nightlife, and Portuguese heritage.', tags: ['beach', 'party', 'relax'] },
      { id: 'dest_2', name: 'Manali', country: 'India', image: 'assets/images/dest-manali.jpg', description: 'Mountain views, snow, and adventure sports.', tags: ['mountain', 'adventure', 'snow'] },
      { id: 'dest_3', name: 'Kasol', country: 'India', image: 'assets/images/dest-kasol.jpg', description: 'Parvati valley, cafes, and scenic treks.', tags: ['mountain', 'nature', 'chill'] },
      { id: 'dest_4', name: 'Rishikesh', country: 'India', image: 'assets/images/dest-rishikesh.jpg', description: 'Yoga capital with rafting and Ganga aarti.', tags: ['spiritual', 'adventure', 'river'] }
    ],
    savedItineraries: [],
    joinRequests: [],
    notifications: [],
    preferences: [],
    activityLog: []
  };
}

function loadDb() {
  if (!fs.existsSync(DB_PATH)) {
    const db = defaultDb();
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
    return db;
  }
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    return { ...defaultDb(), ...JSON.parse(raw) };
  } catch (e) {
    return defaultDb();
  }
}

function saveDb(db) {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

function safeUser(user) {
  if (!user) return null;
  const { password, ...rest } = user;
  return rest;
}

function logActivity(db, action, meta = {}) {
  db.activityLog.unshift({ id: uid('log'), action, meta, createdAt: new Date().toISOString() });
  db.activityLog = db.activityLog.slice(0, 200);
}

function authUser(req, db) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return null;
  return db.users.find(u => u.token === token) || null;
}

function requireAuth(req, res, db) {
  const user = authUser(req, db);
  if (!user) {
    res.status(401).json({ error: 'Unauthorized' });
    return null;
  }
  return user;
}

// Health
app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'kibi-ce1-backend' }));

// Auth
app.post('/api/auth/register', (req, res) => {
  const db = loadDb();
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ error: 'name, email, password required' });
  const exists = db.users.find(u => u.email.toLowerCase() === String(email).toLowerCase());
  if (exists) return res.status(409).json({ error: 'Email already registered' });
  const user = {
    id: uid('user'), name, email, password, // plain for CE1 demo parity with localStorage
    role: db.users.length === 0 ? 'admin' : 'user',
    status: 'active', createdAt: new Date().toISOString(),
    token: uid('token')
  };
  db.users.push(user);
  logActivity(db, 'user_registered', { userId: user.id, email: user.email });
  saveDb(db);
  res.status(201).json({ user: safeUser(user), token: user.token });
});

app.post('/api/auth/login', (req, res) => {
  const db = loadDb();
  const { email, password } = req.body || {};
  const user = db.users.find(u => u.email.toLowerCase() === String(email || '').toLowerCase() && u.password === password);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  if (user.status === 'blocked') return res.status(403).json({ error: 'User blocked' });
  user.token = user.token || uid('token');
  user.lastLoginAt = new Date().toISOString();
  logActivity(db, 'user_login', { userId: user.id });
  saveDb(db);
  res.json({ user: safeUser(user), token: user.token });
});

app.get('/api/auth/me', (req, res) => {
  const db = loadDb();
  const user = requireAuth(req, res, db);
  if (!user) return;
  res.json({ user: safeUser(user) });
});

// Users
app.get('/api/users', (req, res) => {
  const db = loadDb();
  res.json(db.users.map(safeUser));
});
app.get('/api/users/:id', (req, res) => {
  const db = loadDb();
  const user = db.users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(safeUser(user));
});
app.put('/api/users/:id', (req, res) => {
  const db = loadDb();
  const idx = db.users.findIndex(u => u.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const { password, token, id, ...updates } = req.body || {};
  db.users[idx] = { ...db.users[idx], ...updates, updatedAt: new Date().toISOString() };
  saveDb(db);
  res.json(safeUser(db.users[idx]));
});
app.delete('/api/users/:id', (req, res) => {
  const db = loadDb();
  const before = db.users.length;
  db.users = db.users.filter(u => u.id !== req.params.id);
  if (db.users.length === before) return res.status(404).json({ error: 'Not found' });
  saveDb(db);
  res.json({ ok: true });
});

// Destinations
app.get('/api/destinations', (req, res) => {
  const db = loadDb();
  res.json(db.destinations);
});
app.post('/api/destinations', (req, res) => {
  const db = loadDb();
  const dest = { id: uid('dest'), ...req.body };
  db.destinations.push(dest);
  saveDb(db);
  res.status(201).json(dest);
});

// Trips
app.get('/api/trips', (req, res) => {
  const db = loadDb();
  const { userId } = req.query;
  const items = userId ? db.trips.filter(t => t.userId === userId) : db.trips;
  res.json(items);
});
app.get('/api/trips/:id', (req, res) => {
  const db = loadDb();
  const trip = db.trips.find(t => t.id === req.params.id);
  if (!trip) return res.status(404).json({ error: 'Not found' });
  res.json(trip);
});
app.post('/api/trips', (req, res) => {
  const db = loadDb();
  const trip = { id: uid('trip'), createdAt: new Date().toISOString(), ...req.body };
  db.trips.push(trip);
  logActivity(db, 'trip_created', { tripId: trip.id, userId: trip.userId });
  saveDb(db);
  res.status(201).json(trip);
});
app.put('/api/trips/:id', (req, res) => {
  const db = loadDb();
  const idx = db.trips.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  db.trips[idx] = { ...db.trips[idx], ...req.body, id: db.trips[idx].id, updatedAt: new Date().toISOString() };
  saveDb(db);
  res.json(db.trips[idx]);
});
app.delete('/api/trips/:id', (req, res) => {
  const db = loadDb();
  const before = db.trips.length;
  db.trips = db.trips.filter(t => t.id !== req.params.id);
  if (db.trips.length === before) return res.status(404).json({ error: 'Not found' });
  saveDb(db);
  res.json({ ok: true });
});

// Saved itineraries
app.get('/api/saved-itineraries', (req, res) => {
  const db = loadDb();
  const { userId } = req.query;
  const items = userId ? db.savedItineraries.filter(i => i.userId === userId) : db.savedItineraries;
  res.json(items);
});
app.post('/api/saved-itineraries', (req, res) => {
  const db = loadDb();
  const item = { id: uid('saved'), savedAt: new Date().toISOString(), ...req.body };
  db.savedItineraries.unshift(item);
  saveDb(db);
  res.status(201).json(item);
});
app.delete('/api/saved-itineraries/:id', (req, res) => {
  const db = loadDb();
  db.savedItineraries = db.savedItineraries.filter(i => i.id !== req.params.id);
  saveDb(db);
  res.json({ ok: true });
});

// Join requests
app.get('/api/join-requests', (req, res) => {
  const db = loadDb();
  const { tripId, userId } = req.query;
  let items = db.joinRequests;
  if (tripId) items = items.filter(r => r.tripId === tripId);
  if (userId) items = items.filter(r => r.userId === userId);
  res.json(items);
});
app.post('/api/join-requests', (req, res) => {
  const db = loadDb();
  const item = { id: uid('jr'), status: 'pending', createdAt: new Date().toISOString(), ...req.body };
  db.joinRequests.push(item);
  saveDb(db);
  res.status(201).json(item);
});
app.put('/api/join-requests/:id', (req, res) => {
  const db = loadDb();
  const idx = db.joinRequests.findIndex(r => r.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  db.joinRequests[idx] = { ...db.joinRequests[idx], ...req.body, updatedAt: new Date().toISOString() };
  saveDb(db);
  res.json(db.joinRequests[idx]);
});

// Notifications
app.get('/api/notifications', (req, res) => {
  const db = loadDb();
  const { userId } = req.query;
  const items = userId ? db.notifications.filter(n => n.userId === userId) : db.notifications;
  res.json(items);
});
app.post('/api/notifications', (req, res) => {
  const db = loadDb();
  const item = { id: uid('notif'), read: false, createdAt: new Date().toISOString(), ...req.body };
  db.notifications.unshift(item);
  saveDb(db);
  res.status(201).json(item);
});
app.put('/api/notifications/:id/read', (req, res) => {
  const db = loadDb();
  const n = db.notifications.find(x => x.id === req.params.id);
  if (!n) return res.status(404).json({ error: 'Not found' });
  n.read = true;
  saveDb(db);
  res.json(n);
});

// Preferences
app.get('/api/preferences/:userId', (req, res) => {
  const db = loadDb();
  const pref = db.preferences.find(p => p.userId === req.params.userId);
  res.json(pref || { userId: req.params.userId, preferences: {} });
});
app.put('/api/preferences/:userId', (req, res) => {
  const db = loadDb();
  const idx = db.preferences.findIndex(p => p.userId === req.params.userId);
  const item = { userId: req.params.userId, ...(req.body || {}), updatedAt: new Date().toISOString() };
  if (idx === -1) db.preferences.push(item); else db.preferences[idx] = { ...db.preferences[idx], ...item };
  saveDb(db);
  res.json(item);
});

// Admin stats
app.get('/api/admin/stats', (_req, res) => {
  const db = loadDb();
  res.json({
    users: db.users.length,
    trips: db.trips.length,
    destinations: db.destinations.length,
    joinRequests: db.joinRequests.length,
    savedItineraries: db.savedItineraries.length
  });
});

// Serve CE1 static frontend
app.use(express.static(CLIENT_DIR));

app.listen(PORT, () => {
  console.log(`Kibi CE1 backend running on http://localhost:${PORT}`);
  console.log(`Serving static CE1 frontend from ${CLIENT_DIR}`);
});
