const joinModel = require('../models/joinRequestModel');

async function listJoinRequests(req, res) {
  const { tripId, userId } = req.query;
  return res.json(joinModel.findAll({ tripId, userId }));
}

async function createJoinRequest(req, res) {
  const { tripId } = req.body || {};
  if (!tripId) return res.status(400).json({ error: 'tripId is required' });
  const item = joinModel.create(req.body || {});
  return res.status(201).json(item);
}

async function updateJoinRequest(req, res) {
  const existing = joinModel.findById(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Join request not found' });
  const allowed = ['pending', 'approved', 'rejected'];
  if (req.body && req.body.status && !allowed.includes(req.body.status)) {
    return res.status(400).json({ error: `status must be one of: ${allowed.join(', ')}` });
  }
  const updated = joinModel.update(req.params.id, req.body || {});
  return res.json(updated);
}

module.exports = { listJoinRequests, createJoinRequest, updateJoinRequest };
