const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/promiseController');

router.get('/', ctrl.list);
router.get('/:id', ctrl.detail);
router.get('/:id/update', ctrl.updateForm);
router.post('/:id/update', ctrl.addUpdate);

module.exports = router;
