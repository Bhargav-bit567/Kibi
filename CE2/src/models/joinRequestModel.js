const { loadDb, saveDb, nextId } = require('../config/db');

function findAll(filter = {}) {
  const db = loadDb();
  let items = db.joinRequests;
  if (filter.tripId) items = items.filter((r) => r.tripId === filter.tripId);
  if (filter.userId) items = items.filter((r) => r.userId === filter.userId);
  return items;
}

function findById(id) {
  const db = loadDb();
  return db.joinRequests.find((r) => r.id === id) || null;
}

function create(data) {
  const db = loadDb();
  const item = {
    id: nextId('jr'),
    tripId: data.tripId,
    userId: data.userId || null,
    name: data.name || '',
    message: data.message || '',
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  db.joinRequests.push(item);
  saveDb(db);
  return item;
}

function update(id, updates) {
  const db = loadDb();
  const idx = db.joinRequests.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  const { id: _id, ...rest } = updates || {};
  db.joinRequests[idx] = { ...db.joinRequests[idx], ...rest, id: db.joinRequests[idx].id, updatedAt: new Date().toISOString() };
  saveDb(db);
  return db.joinRequests[idx];
}

module.exports = { findAll, findById, create, update };
