const fs = require('fs');
const path = require('path');
const env = require('./env');

function defaultDb() {
  return {
    users: [],
    trips: [],
    destinations: [
      { id: 'dest_1', name: 'Goa', country: 'India', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80', description: 'Beaches, nightlife, and Portuguese heritage.', tags: ['beach', 'party', 'relax'], rating: 4.6 },
      { id: 'dest_2', name: 'Manali', country: 'India', image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80', description: 'Mountain views, snow, and adventure sports.', tags: ['mountain', 'adventure', 'snow'], rating: 4.7 },
      { id: 'dest_3', name: 'Kasol', country: 'India', image: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?w=800&q=80', description: 'Parvati valley, cafes, and scenic treks.', tags: ['mountain', 'nature', 'chill'], rating: 4.5 },
      { id: 'dest_4', name: 'Rishikesh', country: 'India', image: 'https://images.unsplash.com/photo-1609766857326-18c204c2cf31?w=800&q=80', description: 'Yoga capital with rafting and Ganga aarti.', tags: ['spiritual', 'adventure', 'river'], rating: 4.6 },
      { id: 'dest_5', name: 'Jaipur', country: 'India', image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80', description: 'The Pink City of forts, palaces, and bazaars.', tags: ['culture', 'history', 'food'], rating: 4.5 }
    ],
    savedItineraries: [],
    joinRequests: [],
    notifications: [],
    preferences: [],
    activityLog: []
  };
}

function resolveDataFile() {
  const p = env.DATA_FILE;
  return path.isAbsolute(p) ? p : path.resolve(process.cwd(), p);
}

function initDb() {
  const file = resolveDataFile();
  if (!fs.existsSync(file)) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(defaultDb(), null, 2));
  }
  return file;
}

function loadDb() {
  const file = initDb();
  try {
    const raw = fs.readFileSync(file, 'utf8');
    const parsed = JSON.parse(raw);
    return { ...defaultDb(), ...parsed };
  } catch (_e) {
    const fresh = defaultDb();
    fs.writeFileSync(file, JSON.stringify(fresh, null, 2));
    return fresh;
  }
}

function saveDb(db) {
  const file = initDb();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(db, null, 2));
  return db;
}

function nextId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(16).slice(2, 10)}`;
}

function logActivity(db, action, meta = {}) {
  db.activityLog = db.activityLog || [];
  db.activityLog.unshift({ id: nextId('log'), action, meta, createdAt: new Date().toISOString() });
  db.activityLog = db.activityLog.slice(0, 200);
}

module.exports = { loadDb, saveDb, initDb, nextId, logActivity, defaultDb };
