const prefModel = require('../models/preferenceModel');

async function getPreferences(req, res) {
  const item = prefModel.getByUserId(req.params.userId);
  return res.json(item);
}

async function updatePreferences(req, res) {
  const body = req.body || {};
  const prefs = body.preferences || body;
  const item = prefModel.upsert(req.params.userId, { preferences: prefs });
  return res.json(item);
}

module.exports = { getPreferences, updatePreferences };
