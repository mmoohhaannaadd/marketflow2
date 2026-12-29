const router = require('express').Router();
const c = require('../controllers/userController');
const { requireAuth, requireRole } = require('../middleware/auth');

router.use(requireAuth, requireRole('ADMIN'));
router.get('/', c.list);
router.post('/', c.create);
router.patch('/:id', c.update);
router.patch('/:id/deactivate', c.deactivate);

module.exports = { path: '/users', router };
