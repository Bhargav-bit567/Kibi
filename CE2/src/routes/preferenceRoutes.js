const router = require('express').Router();
const ctrl = require('../controllers/preferenceController');

router.get('/:userId', ctrl.getPreferences);
router.put('/:userId', ctrl.updatePreferences);

module.exports = router;
