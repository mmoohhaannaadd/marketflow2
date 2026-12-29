const router = require('express').Router();
const { dashboard } = require('../controllers/dashboardController');
const { requireAuth, requireRole } = require('../middleware/auth');

router.get('/', requireAuth, requireRole('ADMIN'), dashboard);

module.exports = { path: '/dashboard', router };
