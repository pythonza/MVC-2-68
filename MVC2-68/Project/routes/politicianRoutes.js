const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/politicianController');

router.get('/', ctrl.list);

module.exports = router;
