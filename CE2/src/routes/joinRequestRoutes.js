const router = require('express').Router();
const ctrl = require('../controllers/joinRequestController');

router.get('/', ctrl.listJoinRequests);
router.post('/', ctrl.createJoinRequest);
router.put('/:id', ctrl.updateJoinRequest);

module.exports = router;
