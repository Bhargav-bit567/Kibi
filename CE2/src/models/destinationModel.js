const { loadDb, saveDb, nextId } = require('../config/db');

function findAll() {
  const db = loadDb();
  return db.destinations;
}

function findById(id) {
  const db = loadDb();
  return db.destinations.find((d) => d.id === id) || null;
}

function create(data) {
  const db = loadDb();
  const dest = {
    id: nextId('dest'),
    name: data.name,
    country: data.country || '',
    image: data.image || '',
    description: data.description || '',
    tags: Array.isArray(data.tags) ? data.tags : [],
    rating: data.rating ?? null,
    createdAt: new Date().toISOString()
  };
  db.destinations.push(dest);
  saveDb(db);
  return dest;
}

function update(id, updates) {
  const db = loadDb();
  const idx = db.destinations.findIndex((d) => d.id === id);
  if (idx === -1) return null;
  const { id: _id, ...rest } = updates || {};
  db.destinations[idx] = { ...db.destinations[idx], ...rest, id: db.destinations[idx].id, updatedAt: new Date().toISOString() };
  saveDb(db);
  return db.destinations[idx];
}

function remove(id) {
  const db = loadDb();
  const before = db.destinations.length;
  db.destinations = db.destinations.filter((d) => d.id !== id);
  if (db.destinations.length === before) return false;
  saveDb(db);
  return true;
}

module.exports = { findAll, findById, create, update, remove };
