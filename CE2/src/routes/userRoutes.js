const router = require('express').Router();
const ctrl = require('../controllers/userController');
const { authenticate, requireAdmin } = require('../middleware/auth');

router.get('/', authenticate, requireAdmin, ctrl.listUsers);
router.get('/:id', authenticate, ctrl.getUser);
router.put('/:id', authenticate, ctrl.updateUser);
router.delete('/:id', authenticate, requireAdmin, ctrl.deleteUser);

module.exports = router;
