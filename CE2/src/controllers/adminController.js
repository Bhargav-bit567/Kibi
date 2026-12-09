const { loadDb } = require('../config/db');

async function stats(_req, res) {
  const db = loadDb();
  return res.json({
    users: db.users.length,
    trips: db.trips.length,
    destinations: db.destinations.length,
    joinRequests: db.joinRequests.length,
    savedItineraries: db.savedItineraries.length,
    notifications: db.notifications.length,
    recentActivity: (db.activityLog || []).slice(0, 10)
  });
}

module.exports = { stats };
