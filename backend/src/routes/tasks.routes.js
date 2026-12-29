const router = require('express').Router();
const c = require('../controllers/taskController');
const { requireAuth, requireRole } = require('../middleware/auth');

router.post('/', requireAuth, requireRole('ADMIN'), c.create);
router.post('/:id/start', requireAuth, c.start);
router.patch('/:id/publish', requireAuth, requireRole('ADMIN'), c.publish);

module.exports = { path: '/tasks', router };
