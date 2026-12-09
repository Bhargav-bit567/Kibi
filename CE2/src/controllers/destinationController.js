const destinationModel = require('../models/destinationModel');

async function listDestinations(_req, res) {
  return res.json(destinationModel.findAll());
}

async function getDestination(req, res) {
  const dest = destinationModel.findById(req.params.id);
  if (!dest) return res.status(404).json({ error: 'Destination not found' });
  return res.json(dest);
}

async function createDestination(req, res) {
  const { name } = req.body || {};
  if (!name) return res.status(400).json({ error: 'name is required' });
  const dest = destinationModel.create(req.body || {});
  return res.status(201).json(dest);
}

async function updateDestination(req, res) {
  const updated = destinationModel.update(req.params.id, req.body || {});
  if (!updated) return res.status(404).json({ error: 'Destination not found' });
  return res.json(updated);
}

async function deleteDestination(req, res) {
  const ok = destinationModel.remove(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Destination not found' });
  return res.json({ ok: true });
}

module.exports = { listDestinations, getDestination, createDestination, updateDestination, deleteDestination };
