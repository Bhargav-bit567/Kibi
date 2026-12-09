const savedModel = require('../models/savedItineraryModel');

async function listSaved(req, res) {
  const { userId } = req.query;
  return res.json(savedModel.findAll({ userId }));
}

async function getSaved(req, res) {
  const item = savedModel.findById(req.params.id);
  if (!item) return res.status(404).json({ error: 'Saved itinerary not found' });
  return res.json(item);
}

async function createSaved(req, res) {
  const body = req.body || {};
  if (!body.userId && !body.tripId && !body.name) {
    return res.status(400).json({ error: 'userId, tripId, or name is required' });
  }
  const item = savedModel.create(body);
  return res.status(201).json(item);
}

async function deleteSaved(req, res) {
  const ok = savedModel.remove(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Saved itinerary not found' });
  return res.json({ ok: true });
}

module.exports = { listSaved, getSaved, createSaved, deleteSaved };
