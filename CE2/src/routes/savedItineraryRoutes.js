const router = require('express').Router();
const ctrl = require('../controllers/savedItineraryController');

router.get('/', ctrl.listSaved);
router.get('/:id', ctrl.getSaved);
router.post('/', ctrl.createSaved);
router.delete('/:id', ctrl.deleteSaved);

module.exports = router;
