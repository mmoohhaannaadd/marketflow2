const router = require('express').Router();
const { login, me } = require('../controllers/authController');
const { requireAuth } = require('../middleware/auth');

router.post('/login', login);
router.get('/me', requireAuth, me);

// this file is served under /api/auth
module.exports = { path: '/auth', router };
