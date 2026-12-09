const router = require('express').Router();
const ctrl = require('../controllers/tripController');
const { optionalAuth } = require('../middleware/auth');

router.get('/', ctrl.listTrips);
router.get('/:id', ctrl.getTrip);
router.post('/', optionalAuth, ctrl.createTrip);
router.put('/:id', ctrl.updateTrip);
router.delete('/:id', ctrl.deleteTrip);

module.exports = router;
