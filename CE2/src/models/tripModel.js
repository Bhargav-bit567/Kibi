const { loadDb, saveDb, nextId } = require('../config/db');

function findAll(filter = {}) {
  const db = loadDb();
  let items = db.trips;
  if (filter.userId) items = items.filter((t) => t.userId === filter.userId);
  return items;
}

function findById(id) {
  const db = loadDb();
  return db.trips.find((t) => t.id === id) || null;
}

function create(data) {
  const db = loadDb();
  const trip = {
    id: nextId('trip'),
    userId: data.userId || null,
    destination: data.destination,
    startDate: data.startDate || null,
    endDate: data.endDate || null,
    budget: data.budget ?? null,
    travelStyle: data.travelStyle || 'solo',
    travelers: data.travelers || 1,
    notes: data.notes || '',
    status: data.status || 'planned',
    itinerary: data.itinerary || [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  db.trips.push(trip);
  saveDb(db);
  return trip;
}

function update(id, updates) {
  const db = loadDb();
  const idx = db.trips.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  const { id: _id, createdAt: _c, ...rest } = updates || {};
  db.trips[idx] = { ...db.trips[idx], ...rest, id: db.trips[idx].id, updatedAt: new Date().toISOString() };
  saveDb(db);
  return db.trips[idx];
}

function remove(id) {
  const db = loadDb();
  const before = db.trips.length;
  db.trips = db.trips.filter((t) => t.id !== id);
  if (db.trips.length === before) return false;
  saveDb(db);
  return true;
}

module.exports = { findAll, findById, create, update, remove };
