const router = require('express').Router();
const ctrl = require('../controllers/destinationController');

router.get('/', ctrl.listDestinations);
router.get('/:id', ctrl.getDestination);
router.post('/', ctrl.createDestination);
router.put('/:id', ctrl.updateDestination);
router.delete('/:id', ctrl.deleteDestination);

module.exports = router;
