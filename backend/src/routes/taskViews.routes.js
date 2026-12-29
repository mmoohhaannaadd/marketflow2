const router = require('express').Router();
const c = require('../controllers/taskViewController');
const { requireAuth } = require('../middleware/auth');

router.get('/', requireAuth, c.list);
router.get('/mine', requireAuth, c.mine); // must be before /:id
router.get('/:id', requireAuth, c.getOne);
router.get('/:id/comments', requireAuth, c.listComments);
router.post('/:id/comments', requireAuth, c.addComment);
router.get('/:id/history', requireAuth, c.history);

module.exports = { path: '/tasks', router };
