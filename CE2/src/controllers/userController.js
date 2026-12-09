const bcrypt = require('bcryptjs');
const userModel = require('../models/userModel');

async function listUsers(_req, res) {
  return res.json(userModel.findAll());
}

async function getUser(req, res) {
  const user = userModel.findById(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  return res.json(user);
}

async function updateUser(req, res) {
  const target = userModel.findRawById(req.params.id);
  if (!target) return res.status(404).json({ error: 'User not found' });

  // Only the user themselves or an admin can update
  const isSelf = req.user && req.user.id === req.params.id;
  const isAdmin = req.user && req.user.role === 'admin';
  if (!isSelf && !isAdmin) return res.status(403).json({ error: 'Forbidden' });

  const updates = { ...req.body };
  // Prevent privilege escalation by non-admins
  if (!isAdmin) {
    delete updates.role;
    delete updates.status;
  }
  if (updates.password) {
    updates.password = await bcrypt.hash(String(updates.password), 10);
  }
  if (updates.email) updates.email = String(updates.email).toLowerCase();

  const updated = userModel.update(req.params.id, updates);
  return res.json(userModel.safeUser(updated));
}

async function deleteUser(req, res) {
  const ok = userModel.remove(req.params.id);
  if (!ok) return res.status(404).json({ error: 'User not found' });
  return res.json({ ok: true });
}

module.exports = { listUsers, getUser, updateUser, deleteUser };
