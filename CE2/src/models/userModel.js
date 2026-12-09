const { loadDb, saveDb, nextId } = require('../config/db');

function safeUser(user) {
  if (!user) return null;
  const { password, ...rest } = user;
  return rest;
}

function findAll() {
  const db = loadDb();
  return db.users.map(safeUser);
}

function findById(id) {
  const db = loadDb();
  return safeUser(db.users.find((u) => u.id === id) || null);
}

function findByEmail(email) {
  const db = loadDb();
  return db.users.find((u) => u.email.toLowerCase() === String(email).toLowerCase()) || null;
}

function findRawById(id) {
  const db = loadDb();
  return db.users.find((u) => u.id === id) || null;
}

function create(data) {
  const db = loadDb();
  const user = {
    id: nextId('user'),
    name: data.name,
    email: String(data.email).toLowerCase(),
    password: data.password,
    role: data.role || (db.users.length === 0 ? 'admin' : 'user'),
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  db.users.push(user);
  saveDb(db);
  return user;
}

function update(id, updates) {
  const db = loadDb();
  const idx = db.users.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  const { password, id: _id, ...rest } = updates || {};
  db.users[idx] = { ...db.users[idx], ...rest, updatedAt: new Date().toISOString() };
  // only allow password update if explicitly provided and already hashed
  if (password) db.users[idx].password = password;
  saveDb(db);
  return db.users[idx];
}

function remove(id) {
  const db = loadDb();
  const before = db.users.length;
  db.users = db.users.filter((u) => u.id !== id);
  if (db.users.length === before) return false;
  saveDb(db);
  return true;
}

function touchLastLogin(id) {
  const db = loadDb();
  const u = db.users.find((x) => x.id === id);
  if (u) {
    u.lastLoginAt = new Date().toISOString();
    saveDb(db);
  }
}

module.exports = { findAll, findById, findByEmail, findRawById, create, update, remove, safeUser, touchLastLogin };
