const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/postsController');
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');

// PUBLIC (Frontend)
router.get('/', ctrl.list);
router.get('/:slug', ctrl.getBySlug);

// CMS ADMIN
router.post('/', auth, role(['admin', 'editor']), ctrl.create);
router.put('/:id', auth, role(['admin', 'editor']), ctrl.update);
router.delete('/:id', auth, role(['admin']), ctrl.delete);

module.exports = router;
