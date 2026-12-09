const bcrypt = require('bcryptjs');
const userModel = require('../models/userModel');
const { signToken } = require('../middleware/auth');
const { isEmail } = require('../middleware/validate');
const { loadDb, saveDb, logActivity } = require('../config/db');

async function register(req, res) {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ error: 'name, email, password are required' });
  if (!isEmail(email)) return res.status(400).json({ error: 'Invalid email format' });
  if (String(password).length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' });

  const existing = userModel.findByEmail(email);
  if (existing) return res.status(409).json({ error: 'Email already registered' });

  const hashed = await bcrypt.hash(password, 10);
  const user = userModel.create({ name, email, password: hashed });
  const token = signToken(user);

  const db = loadDb();
  logActivity(db, 'user_registered', { userId: user.id, email: user.email });
  saveDb(db);

  return res.status(201).json({ user: userModel.safeUser(user), token });
}

async function login(req, res) {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'email and password are required' });

  const user = userModel.findByEmail(email);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  if (user.status === 'blocked') return res.status(403).json({ error: 'User is blocked' });

  const ok = await bcrypt.compare(String(password), user.password);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

  userModel.touchLastLogin(user.id);
  const token = signToken(user);

  const db = loadDb();
  logActivity(db, 'user_login', { userId: user.id });
  saveDb(db);

  return res.json({ user: userModel.safeUser(user), token });
}

async function me(req, res) {
  return res.json({ user: userModel.safeUser(req.user) });
}

module.exports = { register, login, me };
