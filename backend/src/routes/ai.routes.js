const router = require('express').Router();
const c = require('../controllers/aiController');
const { requireAuth } = require('../middleware/auth');

router.get('/:id/ai/messages', requireAuth, c.list);
router.post('/:id/ai/messages', requireAuth, c.send);

module.exports = { path: '/clients', router };
