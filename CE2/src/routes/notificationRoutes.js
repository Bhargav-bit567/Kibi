const router = require('express').Router();
const ctrl = require('../controllers/notificationController');

router.get('/', ctrl.listNotifications);
router.post('/', ctrl.createNotification);
router.put('/:id/read', ctrl.markRead);

module.exports = router;
