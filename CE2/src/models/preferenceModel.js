const { loadDb, saveDb } = require('../config/db');

function getByUserId(userId) {
  const db = loadDb();
  return db.preferences.find((p) => p.userId === userId) || { userId, preferences: {} };
}

function upsert(userId, data) {
  const db = loadDb();
  const idx = db.preferences.findIndex((p) => p.userId === userId);
  const item = {
    userId,
    preferences: data.preferences || data || {},
    updatedAt: new Date().toISOString()
  };
  if (idx === -1) {
    item.createdAt = new Date().toISOString();
    db.preferences.push(item);
  } else {
    db.preferences[idx] = { ...db.preferences[idx], ...item };
  }
  saveDb(db);
  return idx === -1 ? item : db.preferences[idx];
}

module.exports = { getByUserId, upsert };
