const router = require('express').Router();

const authRoutes = require('./authRoutes');
const userRoutes = require('./userRoutes');
const tripRoutes = require('./tripRoutes');
const destinationRoutes = require('./destinationRoutes');
const savedItineraryRoutes = require('./savedItineraryRoutes');
const joinRequestRoutes = require('./joinRequestRoutes');
const notificationRoutes = require('./notificationRoutes');
const preferenceRoutes = require('./preferenceRoutes');
const adminRoutes = require('./adminRoutes');

router.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'kibi-ce2-backend', ts: new Date().toISOString() });
});

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/trips', tripRoutes);
router.use('/destinations', destinationRoutes);
router.use('/saved-itineraries', savedItineraryRoutes);
router.use('/join-requests', joinRequestRoutes);
router.use('/notifications', notificationRoutes);
router.use('/preferences', preferenceRoutes);
router.use('/admin', adminRoutes);

module.exports = router;
