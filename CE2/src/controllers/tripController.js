const tripModel = require('../models/tripModel');
const { loadDb, saveDb, logActivity } = require('../config/db');

async function listTrips(req, res) {
  const { userId } = req.query;
  const items = tripModel.findAll({ userId });
  return res.json(items);
}

async function getTrip(req, res) {
  const trip = tripModel.findById(req.params.id);
  if (!trip) return res.status(404).json({ error: 'Trip not found' });
  return res.json(trip);
}

async function createTrip(req, res) {
  const { destination } = req.body || {};
  if (!destination) return res.status(400).json({ error: 'destination is required' });
  const trip = tripModel.create({
    ...req.body,
    userId: (req.body && req.body.userId) || (req.user ? req.user.id : null)
  });

  const db = loadDb();
  logActivity(db, 'trip_created', { tripId: trip.id, userId: trip.userId, destination: trip.destination });
  saveDb(db);

  return res.status(201).json(trip);
}

async function updateTrip(req, res) {
  const existing = tripModel.findById(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Trip not found' });
  const updated = tripModel.update(req.params.id, req.body || {});
  return res.json(updated);
}

async function deleteTrip(req, res) {
  const ok = tripModel.remove(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Trip not found' });
  return res.json({ ok: true });
}

module.exports = { listTrips, getTrip, createTrip, updateTrip, deleteTrip };
