const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/mediaController');
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');

router.get('/', auth, role(['admin','editor']), ctrl.list);
router.post('/upload', auth, role(['admin','editor']), ctrl.upload);

module.exports = router;
