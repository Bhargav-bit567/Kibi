const { loadDb, saveDb, nextId } = require('../config/db');

function findAll(filter = {}) {
  const db = loadDb();
  let items = db.savedItineraries;
  if (filter.userId) items = items.filter((i) => i.userId === filter.userId);
  return items;
}

function findById(id) {
  const db = loadDb();
  return db.savedItineraries.find((i) => i.id === id) || null;
}

function create(data) {
  const db = loadDb();
  const item = {
    id: nextId('saved'),
    userId: data.userId || null,
    tripId: data.tripId || null,
    name: data.name || 'Saved itinerary',
    destination: data.destination || '',
    days: Array.isArray(data.days) ? data.days : [],
    budget: data.budget ?? data.meta?.budget ?? null,
    meta: data.meta || {},
    savedAt: data.savedAt || new Date().toISOString()
  };
  db.savedItineraries.unshift(item);
  saveDb(db);
  return item;
}

function remove(id) {
  const db = loadDb();
  const before = db.savedItineraries.length;
  db.savedItineraries = db.savedItineraries.filter((i) => i.id !== id);
  if (db.savedItineraries.length === before) return false;
  saveDb(db);
  return true;
}

module.exports = { findAll, findById, create, remove };
