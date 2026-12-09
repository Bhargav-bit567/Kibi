const notifModel = require('../models/notificationModel');

async function listNotifications(req, res) {
  const { userId } = req.query;
  return res.json(notifModel.findAll({ userId }));
}

async function createNotification(req, res) {
  const { userId, message, title } = req.body || {};
  if (!userId || (!message && !title)) {
    return res.status(400).json({ error: 'userId and (message or title) are required' });
  }
  const item = notifModel.create(req.body || {});
  return res.status(201).json(item);
}

async function markRead(req, res) {
  const item = notifModel.markRead(req.params.id);
  if (!item) return res.status(404).json({ error: 'Notification not found' });
  return res.json(item);
}

module.exports = { listNotifications, createNotification, markRead };
