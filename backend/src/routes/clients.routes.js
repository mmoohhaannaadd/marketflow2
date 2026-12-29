const router = require('express').Router();
const c = require('../controllers/clientController');
const { requireAuth, requireRole } = require('../middleware/auth');

router.use(requireAuth);
router.get('/', c.list);
router.post('/', requireRole('ADMIN'), c.create);
router.get('/:id', c.getOne);
router.put('/:id', requireRole('ADMIN'), c.update);
router.patch('/:id/archive', requireRole('ADMIN'), c.archive);

module.exports = { path: '/clients', router };
