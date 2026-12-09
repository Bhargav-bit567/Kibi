const { loadDb, saveDb, nextId } = require('../config/db');

function findAll(filter = {}) {
  const db = loadDb();
  let items = db.notifications;
  if (filter.userId) items = items.filter((n) => n.userId === filter.userId);
  return items;
}

function findById(id) {
  const db = loadDb();
  return db.notifications.find((n) => n.id === id) || null;
}

function create(data) {
  const db = loadDb();
  const item = {
    id: nextId('notif'),
    userId: data.userId || null,
    type: data.type || 'info',
    title: data.title || '',
    message: data.message || '',
    read: false,
    createdAt: new Date().toISOString()
  };
  db.notifications.unshift(item);
  saveDb(db);
  return item;
}

function markRead(id) {
  const db = loadDb();
  const n = db.notifications.find((x) => x.id === id);
  if (!n) return null;
  n.read = true;
  n.readAt = new Date().toISOString();
  saveDb(db);
  return n;
}

module.exports = { findAll, findById, create, markRead };
