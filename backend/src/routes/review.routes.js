const router = require('express').Router();
const c = require('../controllers/reviewController');
const { requireAuth, requireRole } = require('../middleware/auth');

router.post('/:id/submit', requireAuth, c.submit);
router.post('/:id/approve', requireAuth, requireRole('ADMIN'), c.approve);
router.post('/:id/reject', requireAuth, requireRole('ADMIN'), c.reject);

module.exports = { path: '/tasks', router };
